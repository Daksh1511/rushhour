import SwiftUI

/// Shared portrait design tokens. System fonts retain Dynamic Type scaling.
enum RushHourTheme {
    static let cream = Color(red: 1, green: 0.965, blue: 0.898)
    static let paper = Color(red: 1, green: 0.99, blue: 0.965)
    static let ink = Color(red: 0.23, green: 0.165, blue: 0.125)
    static let muted = Color(red: 0.43, green: 0.36, blue: 0.30)
    static let tomato = Color(red: 0.70, green: 0.20, blue: 0.13)
    static let sage = Color(red: 0.29, green: 0.42, blue: 0.30)
    static let line = Color(red: 0.86, green: 0.81, blue: 0.73)
    static let gutter: CGFloat = 22
    static let radius: CGFloat = 26
    static let buttonHeight: CGFloat = 52

    static func appSceneHeight(accessibility: Bool) -> CGFloat { accessibility ? 230 : 280 }

    static func sceneHeight(width: CGFloat, accessibility: Bool) -> CGFloat {
        // Preserve a landscape camera viewport across phone sizes and text scales.
        min(width / 1.12, accessibility ? 260 : 380)
    }
}

struct RushHourPrimaryButton: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.headline)
            .multilineTextAlignment(.center)
            .fixedSize(horizontal: false, vertical: true)
            .frame(maxWidth: .infinity, minHeight: RushHourTheme.buttonHeight)
            .padding(.horizontal, 16).padding(.vertical, 4)
            .foregroundStyle(.white)
            .background(RushHourTheme.tomato.opacity(configuration.isPressed ? 0.82 : 1),
                        in: RoundedRectangle(cornerRadius: 18))
    }
}

struct RushHourEyebrow: View {
    let text: String
    var body: some View {
        Text(text.uppercased()).font(.caption.weight(.bold)).tracking(1.8)
            .fixedSize(horizontal: false, vertical: true)
            .foregroundStyle(RushHourTheme.muted)
    }
}
