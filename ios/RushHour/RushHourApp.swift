import SwiftUI

@main
struct RushHourApp: App {
    var body: some Scene { WindowGroup { GameHost().preferredColorScheme(.light) } }
}

private struct GameHost: View {
    @AppStorage("rushhour.game.brain") private var brain = "teammate"

    init() {
        // Apply the new default once to existing installs; later choices remain the player's.
        let defaults = UserDefaults.standard
        let migration = "rushhour.game.teammateDefaultApplied"
        if !defaults.bool(forKey: migration) {
            defaults.set("teammate", forKey: "rushhour.game.brain")
            defaults.set(true, forKey: migration)
        }
    }
    @ViewBuilder private var game: some View {
        if brain == "teammate" {
            if let url = Bundle.main.url(forResource: "rushhour-engine", withExtension: "js"), let engine = try? JavaScriptEngine(bundleURL: url) {
                AppShell(engine: engine, usesTeammateEngine: true, switchBrain: { brain = $0 }).id(brain)
            } else {
                VStack(spacing: 20) {
                    Text("The game engine couldn’t load.").font(.headline)
                    Text("Your saved seasons are still on this device.")
                    Button("Return to the original game") { brain = "scripted" }
                }.padding()
            }
        } else {
            AppShell(engine: AppServices.makeEngine(), usesTeammateEngine: false, switchBrain: { brain = $0 }).id(brain)
        }
    }
    var body: some View {
        #if DEBUG
        if ProcessInfo.processInfo.arguments.contains("--design-preview") { RestaurantPreview() }
        else { game }
        #else
        game
        #endif
    }
}
