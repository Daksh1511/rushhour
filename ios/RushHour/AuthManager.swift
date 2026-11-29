import Foundation
import Supabase

/// Authentication is separate from local game saves. No account tokens enter campaign archives.
@MainActor
final class AuthManager: ObservableObject {
    @Published private(set) var email: String?
    @Published private(set) var busy = false
    @Published var errorMessage: String?
    @Published private(set) var codeSent = false
    private let client: SupabaseClient?
    private let redirect = URL(string: "com.daksh.rushhour.auth://callback")!
    var configured: Bool { client != nil }
    var appleAvailable: Bool { configured && Bundle.main.object(forInfoDictionaryKey: "RushHourAppleEnabled") as? String == "YES" }
    var googleAvailable: Bool { configured && Bundle.main.object(forInfoDictionaryKey: "RushHourGoogleEnabled") as? String == "YES" }

    init() {
        let info = Bundle.main.infoDictionary ?? [:]
        let rawURL = (info["RushHourSupabaseURL"] as? String ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        let key = (info["RushHourSupabaseKey"] as? String ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        if let url = URL(string: rawURL), url.scheme == "https", url.host?.hasSuffix(".supabase.co") == true,
           key.hasPrefix("sb_publishable_") {
            client = SupabaseClient(supabaseURL: url, supabaseKey: key)
        } else { client = nil }
    }
    func restore() async {
        guard let client, let session = try? await client.auth.session else { return }
        email = session.user.email ?? "Signed in"
    }
    func requestCode(_ address: String) async {
        guard let client, !busy else { return }
        let value = address.trimmingCharacters(in: .whitespacesAndNewlines)
        guard value.contains("@"), value.count <= 254 else { errorMessage = "Enter a valid email address."; return }
        busy = true; defer { busy = false }
        do { try await client.auth.signInWithOTP(email: value, redirectTo: redirect); codeSent = true; errorMessage = nil }
        catch { errorMessage = "We couldn’t send a sign-in link. Check your connection and try again." }
    }
    func verifyCode(_ address: String, code: String) async -> Bool {
        guard let client, !busy else { return false }
        let clean = code.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !clean.isEmpty, clean.allSatisfy(\.isNumber) else { errorMessage = "Enter the code from your email."; return false }
        busy = true; defer { busy = false }
        do {
            let response = try await client.auth.verifyOTP(email: address.trimmingCharacters(in: .whitespacesAndNewlines), token: clean, type: .email)
            guard let session = response.session else { errorMessage = "This code didn’t complete sign-in."; return false }
            email = session.user.email ?? "Signed in"; errorMessage = nil; codeSent = false; return true
        } catch { errorMessage = "That code could not be verified. Try again or request a new code."; return false }
    }
    func completeEmailLink(_ url: URL) async -> Bool {
        guard let client, url.scheme == redirect.scheme, url.host == redirect.host else { return false }
        do {
            let session = try await client.auth.session(from: url)
            email = session.user.email ?? "Signed in"; errorMessage = nil; codeSent = false
            return true
        } catch {
            errorMessage = "This sign-in link could not be verified. Request a new link on this iPhone."
            return false
        }
    }
    func signIn(_ provider: Provider) async -> Bool {
        guard let client, !busy else { return false }
        busy = true; defer { busy = false }
        do {
            let session = try await client.auth.signInWithOAuth(provider: provider, redirectTo: redirect)
            email = session.user.email ?? "Signed in"; errorMessage = nil; return true
        } catch { errorMessage = "Sign-in didn’t finish. You can try again or play as a guest."; return false }
    }
    func signOut() async {
        guard let client, !busy else { return }
        busy = true; defer { busy = false }
        do { try await client.auth.signOut(scope: .local); email = nil; errorMessage = nil }
        catch { errorMessage = "We couldn’t sign out. Please try again." }
    }
    func resetCode() { codeSent = false; errorMessage = nil }
}
