import SwiftUI

@main
struct RushHourApp: App {
    var body: some Scene {
        WindowGroup {
            Group {
                #if DEBUG
                if ProcessInfo.processInfo.arguments.contains("--design-preview") {
                    RestaurantPreview()
                } else {
                    AppShell()
                }
                #else
                AppShell()
                #endif
            }.preferredColorScheme(.light)
        }
    }
}
