import Foundation

/// JSON-compatible native value types. The frozen TypeScript file remains the wire reference.
/// String IDs are validated at the adapter boundary; engine-private JSON stays opaque to views.
indirect enum EngineJSON: Codable, Equatable, Sendable {
    case null, bool(Bool), number(Double), string(String), array([EngineJSON]), object([String: EngineJSON])
    init(from decoder: Decoder) throws {
        let c = try decoder.singleValueContainer()
        if c.decodeNil() { self = .null }
        else if let v = try? c.decode(Bool.self) { self = .bool(v) }
        else if let v = try? c.decode(Double.self) { self = .number(v) }
        else if let v = try? c.decode(String.self) { self = .string(v) }
        else if let v = try? c.decode([EngineJSON].self) { self = .array(v) }
        else { self = .object(try c.decode([String: EngineJSON].self)) }
    }
    func encode(to encoder: Encoder) throws {
        var c = encoder.singleValueContainer()
        switch self {
        case .null: try c.encodeNil()
        case .bool(let v): try c.encode(v)
        case .number(let v): try c.encode(v)
        case .string(let v): try c.encode(v)
        case .array(let v): try c.encode(v)
        case .object(let v): try c.encode(v)
        }
    }
}

struct ScenarioSetup: Codable, Equatable, Sendable {
    var contractVersion: String
    var situationId: String
    var challenge: String
    var cuisineLabel: String
    var goal: String
    var constraint: String
    var volatility: String
    var skin: String
    var seed: UInt32?
}

struct EngineOption: Codable, Equatable, Sendable {
    var id: String
    var label: String
    var help: String?
    var keywords: [String]?
}

struct SituationInfo: Codable, Equatable, Sendable {
    var id: String
    var challenge: String
    var title: String
    var summary: String
    var keywords: [String]
    var startingHighlights: [String]
    var objectiveTitle: String? = nil
    var learningObjective: String? = nil
}

struct ScoringWeights: Codable, Equatable, Sendable {
    var reviews: Double
    var profit: Double
    var popularity: Double
    var goal: Double
}

struct Catalog: Codable, Equatable, Sendable {
    var contractVersion: String
    var challenges: [EngineOption]
    var situations: [SituationInfo]
    var goals: [EngineOption]
    var constraints: [EngineOption]
    var volatilities: [EngineOption]
    var scoringWeights: ScoringWeights
}

struct MonthlyPlan: Codable, Equatable, Sendable {
    var purchasing: String
    var backupSupplier: Bool
    var staffingHours: Int
    var training: Bool
    var priceAdjustPct: Int
    var promotion: String
    var promotionBudget: Int
    var cashReserve: Int
}

struct Metrics: Codable, Equatable, Sendable {
    var cash: Int
    var popularity: Double
    var reviews: Double
    var profitMonth: Int
    var profitSeason: Int
    var stockServings: Int
    var staffMorale: Int
    var supplierTrust: Int
    var avgWaitMinutes: Int
    var wastePct: Int
}

struct LedgerEntry: Codable, Equatable, Sendable {
    var id: String
    var month: String
    var week: Int
    var day: Int
    var kind: String
    var cashDelta: Int
    var profitDelta: Int
    var cause: String
    var sourceId: String?
}

struct Commitment: Codable, Equatable, Sendable {
    var id: String
    var kind: String
    var title: String
    var dueMonth: String
    var dueWeek: Int
    var cashImpact: Int
    var capacityImpactPct: Int
    var status: String
}

struct DecisionChoice: Codable, Equatable, Sendable {
    var id: String
    var label: String
    var detail: String
    var hints: [String]
    var enabled: Bool
    var disabledReason: String?
}

struct DecisionCard: Codable, Equatable, Sendable {
    var eventId: String
    var templateId: String
    var title: String
    var body: String
    var urgency: String
    var whyNow: String
    var choices: [DecisionChoice]
}

struct DecisionRecord: Codable, Equatable, Sendable {
    var eventId: String
    var templateId: String
    var month: String
    var week: Int
    var choiceId: String
    var choiceLabel: String
    var resultSummary: String
}

struct AdjustmentOption: Codable, Equatable, Sendable {
    var id: String
    var label: String
    var effectSummary: String
}

struct Observation: Codable, Equatable, Sendable {
    var id: String
    var month: String
    var week: Int
    var text: String
    var severity: String
    var adjustmentId: String?
}

struct ExplanationCause: Codable, Equatable, Sendable {
    var label: String
    var amount: Int?
    var ledgerIds: [String]
}

struct Explanation: Codable, Equatable, Sendable {
    var id: String
    var metric: String
    var summary: String
    var causes: [ExplanationCause]
}

struct MonthReview: Codable, Equatable, Sendable {
    var month: String
    var revenue: Int
    var profit: Int
    var cashStart: Int
    var cashEnd: Int
    var popularityStart: Double
    var popularityEnd: Double
    var reviewsStart: Double
    var reviewsEnd: Double
    var explanations: [Explanation]
    var carriedForward: [Commitment]
    var nextMonthRisks: [String]
}

struct Forecast: Codable, Equatable, Sendable {
    var month: String
    var role: String
    var demandOutlook: String
    var expectedLoadPct: Int
    var knownEvents: [String]
    var risks: [String]
    var commitmentsDue: [Commitment]
    var reliability: String
}

struct SceneDeparture: Codable, Equatable, Sendable {
    var reaction: String
    var count: Int
}

struct SceneSnapshot: Codable, Equatable, Sendable {
    var month: String
    var week: Int
    var day: Int
    var arrivalGroups: Int
    var queueLength: Int
    var waitMinutes: Int
    var occupiedSlots: Int
    var totalSlots: Int
    var unavailableDishes: [String]
    var backlogStations: [String]
    var departures: [SceneDeparture]
}

struct CampaignState: Codable, Equatable, Sendable {
    var contractVersion: String
    var campaignId: String
    var runNumber: Int
    var setup: ScenarioSetup
    var seed: UInt32
    var rngCursor: Int
    var month: String
    var week: Int
    var day: Int
    var phase: String
    var metrics: Metrics
    var plan: MonthlyPlan?
    var commitments: [Commitment]
    var ledger: [LedgerEntry]
    var decisionHistory: [DecisionRecord]
    var pendingDecision: DecisionCard?
    var availableAdjustments: [AdjustmentOption]
    var monthReviews: [MonthReview]
    var `internal`: EngineJSON
}

struct MonthlyProfit: Codable, Equatable, Sendable {
    var month: String
    var profit: Int
    var cashEnd: Int
}

struct SeasonScore: Codable, Equatable, Sendable {
    var total: Double
    var reviews: Double
    var profit: Double
    var popularity: Double
    var goal: Double
    var weights: ScoringWeights
    var cappedByCashCrisis: Bool
}

struct GoalOutcome: Codable, Equatable, Sendable {
    var achieved: Bool
    var headline: String
    var details: [String]
}

struct SeasonResult: Codable, Equatable, Sendable {
    var campaignId: String
    var runNumber: Int
    var seed: UInt32
    var setup: ScenarioSetup
    var final: Metrics
    var monthlyProfit: [MonthlyProfit]
    var score: SeasonScore
    var goalOutcome: GoalOutcome
    var highlights: [String]
}

struct RunSummary: Codable, Equatable, Sendable {
    var runId: String
    var savedAtIso: String?
    var result: SeasonResult
}

struct SaveFile: Codable, Equatable, Sendable {
    var format: String
    var contractVersion: String
    var engineVersion: String
    var savedAtIso: String
    var campaign: CampaignState
    var history: [RunSummary]
}

struct AdvanceResult: Codable, Equatable, Sendable {
    var state: CampaignState
    var snapshots: [SceneSnapshot]
    var observations: [Observation]
    var stoppedBecause: String
}

struct RestoredCampaign: Codable, Equatable, Sendable {
    var state: CampaignState
    var history: [RunSummary]
}

enum EngineErrorCode: String, Codable { case bridgeError = "BRIDGE_ERROR", invalidSetup = "INVALID_SETUP", invalidPlan = "INVALID_PLAN", wrongPhase = "WRONG_PHASE", unknownChoice = "UNKNOWN_CHOICE", unknownAdjustment = "UNKNOWN_ADJUSTMENT", unsupportedVersion = "UNSUPPORTED_VERSION", corruptSave = "CORRUPT_SAVE" }
struct EngineFailure: Error, Equatable { let code: EngineErrorCode; let message: String }
typealias EngineResult<T> = Result<T, EngineFailure>

/// Optional capability; the frozen external engine contract does not yet define month rewind.
/// Optional, read-only presentation guidance; not part of the frozen engine contract.
struct ScenarioBriefing: Decodable {
    let body: String
    let startingCondition: String
    let mission: String
    let watch: [String]
    let goal: String
    let constraint: String
    let volatility: String
}
struct DecisionPreview: Decodable {
    let summary: String
    let assumptions: String
    let immediate: [DecisionImpact]?
}
struct DecisionImpact: Decodable {
    let label: String
    let before: EngineJSON
    let after: EngineJSON
    let unit: String
}
struct PlanningWeek: Decodable {
    let week: Int
    let expectedMeals: Int
    let lowerDemand: Int
    let upperDemand: Int
    let capacityMeals: Int
    let peakDay: String
    let peakLoadPct: Int
}
struct PlanningStock: Decodable {
    let targetMeals: Int
    let affordablePurchaseMeals: Int
    let estimatedPurchaseCost: Int
}
struct PlanningPreview: Decodable {
    let upfrontCost: Int
    let cashAfterUpfront: Int
    let spendableCashAfterUpfront: Int
    let menuPrice: Double
    let deliveryDelayRiskPct: Int
    let estimatedMonthlyWages: Int
    let estimatedAgreementFees: Int?
    let monthlyRent: Int
    let otherFixedCosts: Int
    let firstWeekStock: PlanningStock
    let weeks: [PlanningWeek]
    let missionImplications: [String]?
    let warnings: [String]
    let assumptions: String
}
struct MissionCriterion: Decodable {
    let id: String
    let display: String
    let meaning: String
    let action: String
    let met: Bool?
}
struct MissionProgress: Decodable {
    let title: String
    let summary: String
    let targetNote: String?
    let criteria: [MissionCriterion]
    let daysCompleted: Int
    let totalDays: Int
}
struct ScorePart: Decodable {
    let id: String
    let label: String
    let points: Double
    let maximumPoints: Double
}
struct AssessmentScore: Decodable {
    let displayScore: Int
    let parts: [ScorePart]
    let capDeduction: Double
    let cashCrisisCap: Bool
}
struct AssessmentFinancial: Decodable {
    let cash: Int
    let profit: Int
    let cashVsProfit: String
}
struct AssessmentLesson: Decodable {
    let topic: String
    let observation: String
    let implication: String
    let nextSeason: String
}
struct ManagementProfile: Decodable {
    let label: String
    let evidence: [String]
    let note: String?
}
struct SeasonAssessment: Decodable {
    let headline: String
    let summary: String
    let missionLabel: String
    let mission: MissionProgress
    let financial: AssessmentFinancial
    let score: AssessmentScore?
    let strengths: [String]
    let risks: [String]
    let lessons: [AssessmentLesson]
    let managementProfile: ManagementProfile?
    let learningObjective: String?
}
protocol PreviousSeasonEvaluating {
    func getPreviousSeasonResult(state: CampaignState) -> EngineResult<SeasonResult>
}
protocol LegacySeasonEvaluating {
    func getLegacySeasonResult(state: CampaignState) -> EngineResult<SeasonResult>
}
protocol PlayerGuidanceProviding {
    func getMissionProgress(state: CampaignState) throws -> MissionProgress
    func getSeasonAssessment(state: CampaignState) -> EngineResult<SeasonAssessment>
    func previewPlan(state: CampaignState, plan: MonthlyPlan) -> EngineResult<PlanningPreview>
    func getBriefing(state: CampaignState) throws -> ScenarioBriefing
    func previewChoice(state: CampaignState, choiceId: String) -> EngineResult<DecisionPreview>
}

protocol EarlierMonthRestarting {
    func restartMonth(state: CampaignState, month: String) -> EngineResult<CampaignState>
}

protocol RushHourEngine {
    var contractVersion: String { get }
    var engineVersion: String { get }
    func getCatalog() -> Catalog
    func createCampaign(setup: ScenarioSetup) -> EngineResult<CampaignState>
    func getForecast(state: CampaignState) throws -> Forecast
    func beginPlanning(state: CampaignState) -> EngineResult<CampaignState>
    func submitMonthlyPlan(state: CampaignState, plan: MonthlyPlan) -> EngineResult<CampaignState>
    func advance(state: CampaignState, until: String) -> EngineResult<AdvanceResult>
    func applyAdjustment(state: CampaignState, adjustmentId: String) -> EngineResult<CampaignState>
    func resolveChoice(state: CampaignState, eventId: String, choiceId: String) -> EngineResult<CampaignState>
    func continueToNextMonth(state: CampaignState) -> EngineResult<CampaignState>
    func getSeasonResult(state: CampaignState) -> EngineResult<SeasonResult>
    func summarizeRun(state: CampaignState, savedAtIso: String?) -> EngineResult<RunSummary>
    func restart(state: CampaignState, mode: String) -> EngineResult<CampaignState>
    func serialize(state: CampaignState, history: [RunSummary], savedAtIso: String) throws -> String
    func deserialize(json: String) -> EngineResult<RestoredCampaign>
}
