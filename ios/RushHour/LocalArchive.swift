import Foundation

struct StoredSession: Codable, Equatable, Sendable {
    var id: String
    var engineSave: String
    var path: [String]
    var resumeRoute: String
    var selectedPlanID: String?
    var selectedChoiceID: String?
    var checkpoints: [String: String]
    var monthStarts: [String: String]? = nil
    var draftPlan: MonthlyPlan? = nil
}
struct ArchivedSeason: Codable, Equatable, Identifiable, Sendable {
    var id: String // App session identity; identical replays are separate history entries.
    var completedAt: String
    var engineSave: String
    var result: SeasonResult
}
struct LocalArchive: Codable, Equatable, Sendable {
    var format = "rushhour-local"
    var schemaVersion = 1
    var contentVersion = SeasonStory.version
    var session: StoredSession?
    var history: [ArchivedSeason] = []
    var restaurantMovement = true

    func encoded() throws -> Data {
        let encoder = JSONEncoder(); encoder.outputFormatting = [.sortedKeys]
        return try encoder.encode(self)
    }
    static func decode(_ data: Data) throws -> Self {
        guard data.count <= 16 * 1024 * 1024 else { throw SaveProblem.invalid }
        struct Header: Decodable { let format: String; let schemaVersion: Int; let contentVersion: String }
        let header: Header
        do { header = try JSONDecoder().decode(Header.self, from: data) } catch { throw SaveProblem.invalid }
        guard header.format == "rushhour-local", header.schemaVersion == 1, header.contentVersion == SeasonStory.version else { throw SaveProblem.unsupported }
        do { return try JSONDecoder().decode(Self.self, from: data) } catch { throw SaveProblem.invalid }
    }
}
