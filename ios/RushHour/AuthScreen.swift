import SwiftUI
import AuthenticationServices
import Supabase

struct AuthScreen: View {
    @ObservedObject var auth: AuthManager
    let finish: () -> Void
    @State private var address = ""
    @State private var emailMode = false
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    RushHourEyebrow(text: "Welcome to RushHour")
                    Text("Your restaurant is waiting.").font(.largeTitle.bold()).fixedSize(horizontal: false, vertical: true)
                    Text("Sign in or continue as a guest. Progress stays on this iPhone; account sync is coming later.")
                        .font(.subheadline).fixedSize(horizontal: false, vertical: true)
                    if !auth.configured {
                        Text("Account sign-in is being set up. You can play as a guest now.").font(.subheadline)
                            .accessibilityIdentifier("auth-unavailable")
                    }
                    if emailMode {
                        TextField("Email address", text: $address).textContentType(.emailAddress).keyboardType(.emailAddress)
                            .textInputAutocapitalization(.never).autocorrectionDisabled().padding().background(RushHourTheme.paper, in: RoundedRectangle(cornerRadius: 14))
                            .disabled(auth.codeSent || auth.busy)
                        if auth.codeSent {
                            Text("Check your email and open the sign-in link on this iPhone. The link expires and can only be used once.")
                                .fixedSize(horizontal: false, vertical: true)
                            Button("Use another email") { auth.resetCode() }.frame(minHeight: 44)
                        } else {
                            Button("Send sign-in link") { Task { await auth.requestCode(address) } }
                                .buttonStyle(RushHourPrimaryButton()).disabled(auth.busy || !auth.configured)
                            .opacity(auth.busy || !auth.configured ? 0.45 : 1)
                        }
                        Button("Other sign-in options") { auth.resetCode(); emailMode = false }.frame(minHeight: 44)
                    } else {
                        AppleAccountButton(enabled: !auth.busy && auth.appleAvailable) {
                            Task { if await auth.signIn(.apple) { finish() } }
                        }.frame(height: 52).disabled(auth.busy || !auth.appleAvailable)
                            .opacity(auth.busy || !auth.appleAvailable ? 0.45 : 1)
                        Button("Continue with Google") { Task { if await auth.signIn(.google) { finish() } } }
                            .buttonStyle(RushHourPrimaryButton()).disabled(auth.busy || !auth.googleAvailable)
                            .opacity(auth.busy || !auth.googleAvailable ? 0.45 : 1)
                        if auth.configured && (!auth.appleAvailable || !auth.googleAvailable) {
                            Text("Apple and Google sign-in are being set up.").font(.caption)
                        }
                        Button("Continue with email") { emailMode = true }.buttonStyle(RushHourPrimaryButton())
                            .disabled(auth.busy || !auth.configured).opacity(auth.busy || !auth.configured ? 0.45 : 1)
                    }
                    if auth.busy { ProgressView("Connecting…") }
                    if let error = auth.errorMessage { Text(error).foregroundStyle(RushHourTheme.tomato).fixedSize(horizontal: false, vertical: true) }
                    Button("Continue as guest", action: finish).frame(maxWidth: .infinity, minHeight: 52)
                        .accessibilityIdentifier("continue-guest")
                }.padding(24).frame(maxWidth: 520).frame(maxWidth: .infinity)
            }.background(RushHourTheme.cream.ignoresSafeArea()).foregroundStyle(RushHourTheme.ink)
                .navigationTitle("Welcome").navigationBarTitleDisplayMode(.inline)
        }.interactiveDismissDisabled()
    }
}

/// Apple's provided control; the existing Supabase OAuth flow opens the system browser session.
private struct AppleAccountButton: UIViewRepresentable {
    let enabled: Bool
    let action: () -> Void
    func makeCoordinator() -> Coordinator { Coordinator(action: action) }
    func makeUIView(context: Context) -> ASAuthorizationAppleIDButton {
        let button = ASAuthorizationAppleIDButton(authorizationButtonType: .continue, authorizationButtonStyle: .black)
        button.cornerRadius = 18; button.accessibilityLabel = "Continue with Apple"
        button.addTarget(context.coordinator, action: #selector(Coordinator.press), for: .touchUpInside)
        return button
    }
    func updateUIView(_ view: ASAuthorizationAppleIDButton, context: Context) {
        view.isEnabled = enabled
        view.accessibilityTraits = enabled ? [.button] : [.button, .notEnabled]
        context.coordinator.action = action
    }
    final class Coordinator: NSObject {
        var action: () -> Void
        init(action: @escaping () -> Void) { self.action = action }
        @objc func press() { action() }
    }
}
