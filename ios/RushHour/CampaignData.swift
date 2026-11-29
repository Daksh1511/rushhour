import Foundation

// Presentation data only. T05 maps the frozen engine contract into these screen models.
struct ScenarioOverview: Identifiable, Sendable {
    let id: String
    let title: String
    let summary: String
    let highlights: [String]
}
struct PlanOption: Identifiable, Sendable {
    let id: String
    let title: String
    let detail: String
    let enabled: Bool
    let disabledReason: String?
}
struct TeamChoice: Identifiable, Sendable {
    let id: String
    let title: String
    let detail: String
    let response: String
}
struct CampaignPreviewData: Sendable {
    let scenario: ScenarioOverview
    let month: String
    let forecast: String
    let risks: [String]
    let plans: [PlanOption]
    let speaker: String
    let role: String
    let request: String
    let choices: [TeamChoice]
}

/// UI-facing boundary, not a conforming implementation of the TypeScript RushHourEngine.
/// No simulation, serialization, scoring or engine-private state belongs in this protocol yet.
@MainActor
protocol CampaignDataSource {
    func loadPreview() async throws -> CampaignPreviewData?
}

@MainActor
enum AppServices {
    /// Single selection point for the native engine; T07 connects it to campaign screens.
    static func makeEngine() -> any RushHourEngine { ScriptedEngine() }

    static func makeSaveStore(usesTeammateEngine: Bool = false) -> LocalSaveStore? {
        let fm = FileManager.default
        let root = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        #if DEBUG
        let args = ProcessInfo.processInfo.arguments
        if args.contains("--memory-only") || args.contains("--fixture") { return nil }
        if let index = args.firstIndex(of: "--save-profile"), args.indices.contains(index + 1) {
            let name = args[index + 1]
            guard !name.isEmpty, name.count <= 64, name.allSatisfy({ $0.isASCII && ($0.isLetter || $0.isNumber || $0 == "-") }) else { return nil }
            let directory = root.appendingPathComponent("RushHourTestRuns").appendingPathComponent(usesTeammateEngine ? "team-" + name : name)
            // Test fixtures are confined to an explicitly named DEBUG profile; never the player's saves.
            if let fixtureIndex = args.firstIndex(of: "--save-fixture"), args.indices.contains(fixtureIndex + 1), !fm.fileExists(atPath: directory.path) {
                let fixture = args[fixtureIndex + 1]
                try? fm.createDirectory(at: directory.deletingLastPathComponent(), withIntermediateDirectories: true)
                if fixture == "unavailable" { try? Data("occupied".utf8).write(to: directory) }
                else {
                    try? fm.createDirectory(at: directory, withIntermediateDirectories: true)
                    var archive = LocalArchive()
                    if fixture == "corrupt" {
                        try? archive.encoded().write(to: directory.appendingPathComponent("backup.json"))
                        try? Data("{broken".utf8).write(to: directory.appendingPathComponent("current.json"))
                    } else if fixture == "bad-backup" || fixture == "unsupported-backup" {
                        try? archive.encoded().write(to: directory.appendingPathComponent("current.json"))
                        if fixture == "bad-backup" { try? Data("{broken".utf8).write(to: directory.appendingPathComponent("backup.json")) }
                        else { archive.schemaVersion = 99; try? archive.encoded().write(to: directory.appendingPathComponent("backup.json")) }
                    } else if fixture == "unsupported" {
                        archive.schemaVersion = 99
                        try? archive.encoded().write(to: directory.appendingPathComponent("current.json"))
                    }
                }
            }
            return LocalSaveStore(directory: directory)
        }
        #endif
        return LocalSaveStore(directory: root.appendingPathComponent(usesTeammateEngine ? "RushHour/teammate-v1" : "RushHour/scripted-v1"))
    }

    static func makeCampaignDataSource() -> any CampaignDataSource {
        #if DEBUG
        let arguments = ProcessInfo.processInfo.arguments
        if let index = arguments.firstIndex(of: "--fixture"), arguments.indices.contains(index + 1) {
            return PreviewCampaignDataSource(fixture: arguments[index + 1])
        }
        #endif
        return PreviewCampaignDataSource()
    }

    static var failFirstSceneLoad: Bool {
        #if DEBUG
        ProcessInfo.processInfo.arguments.contains("--scene-failure")
        #else
        false
        #endif
    }
}

@MainActor
final class PreviewCampaignDataSource: CampaignDataSource {
    private var failNext: Bool
    private let empty: Bool
    private let holdLoading: Bool

    init(fixture: String = "sample") {
        failNext = fixture == "fail-once"
        empty = fixture == "empty"
        holdLoading = fixture == "loading"
    }

    func loadPreview() async throws -> CampaignPreviewData? {
        if holdLoading { try await Task.sleep(for: .seconds(3600)) }
        try Task.checkCancellation()
        if failNext { failNext = false; throw PreviewLoadError.unavailable }
        guard !empty else { return nil }
        return CampaignPreviewData(
            scenario: ScenarioOverview(id: "sta_weekend", title: "A small team. A busy weekend.",
                summary: "Little Table is ready to open. Your first challenge is making a small team feel ready for the weekend rush.",
                highlights: ["One neighborhood restaurant", "A small team with a lot of heart", "A season from October to January"]),
            month: "October", forecast: "The neighborhood is getting curious.",
            risks: ["More guests may arrive at lunchtime.", "Pickup orders share the same small team.", "A clear plan helps everyone know where to be."],
            plans: [
                PlanOption(id: "support_pickup", title: "Make room at pickup", detail: "Keep one pair of hands ready to help with takeaway orders.", enabled: true, disabledReason: nil),
                PlanOption(id: "steady_floor", title: "Keep the floor steady", detail: "Give each team member a clear station for the opening rush.", enabled: true, disabledReason: nil),
                PlanOption(id: "extra_shift", title: "Add another shift", detail: "Bring another teammate into the room.", enabled: false, disabledReason: "Not available in this preview.")
            ], speaker: "Sam", role: "Your shift lead",
            request: "Pickup orders are piling up. Can someone give me a hand before the next tables arrive?",
            choices: [
                TeamChoice(id: "help_pickup", title: "I’ll help at pickup", detail: "Give Sam some breathing room.", response: "Thanks. I’ll sort the orders while you hand them out."),
                TeamChoice(id: "keep_stations", title: "Let’s keep our stations", detail: "Keep the dining room covered.", response: "Okay. I’ll call out if the pickup queue gets longer.")
            ])
    }
}
private enum PreviewLoadError: Error { case unavailable }
