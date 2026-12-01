import Foundation
import JavaScriptCore

/// Isolated JavaScriptCore adapter for the teammate's pure engine. It has no native/network callbacks.
final class JavaScriptEngine: RushHourEngine, PlayerGuidanceProviding, LegacySeasonEvaluating, PreviousSeasonEvaluating {
    let contractVersion = "1.0.0"
    let engineVersion = "1.0.3"
    private let context: JSContext
    private let catalog: Catalog
    private let scenarioFirst: Bool
    private let encoder = JSONEncoder()
    private let decoder = JSONDecoder()
    private struct Wrapper<T: Decodable>: Decodable { let ok: Bool; let value: T?; let error: Failure? }
    private struct Failure: Decodable { let code: String; let message: String }
    private struct BridgeIssue: Error { let message: String }

    init(bundleURL: URL, scenarioFirst: Bool = true) throws {
        self.scenarioFirst = scenarioFirst
        guard let context = JSContext() else { throw BridgeIssue(message: "JavaScript runtime unavailable.") }
        self.context = context
        let script = try String(contentsOf: bundleURL, encoding: .utf8)
        context.evaluateScript(script)
        guard context.exception == nil else { throw BridgeIssue(message: "Game engine could not load.") }
        context.evaluateScript("""
        function rushHourInvoke(name, encoded) {
          try {
            const guide = name.startsWith('guidance.');
            const legacy = name.startsWith('legacy.');
            const previous = name.startsWith('previous.');
            const strategic = name.startsWith('strategic.');
            const target = guide ? RushHourModule.guidance : legacy ? RushHourLegacyModule.engine : previous ? RushHourPreviousModule.engine : strategic ? RushHourModule.strategic : RushHourModule.engine;
            const method = guide ? name.slice('guidance.'.length) : legacy ? name.slice('legacy.'.length) : previous ? name.slice('previous.'.length) : strategic ? name.slice('strategic.'.length) : name;
            const value = target[method](...JSON.parse(encoded));
            if (name === 'getCatalog' && typeof RushHourModule.strategic?.getScenarioCatalog === 'function') {
              return JSON.stringify({ok:true,value:{...value,situations:RushHourModule.strategic.getScenarioCatalog()}});
            }
            return JSON.stringify({ok:true,value});
          }
          catch (_) { return JSON.stringify({ok:false,error:{code:'BRIDGE_ERROR',message:'Game engine request failed.'}}); }
        }
        """)
        guard context.exception == nil, let invoke = context.objectForKeyedSubscript("rushHourInvoke"), !invoke.isUndefined,
              let raw = invoke.call(withArguments: ["getCatalog", "[]"])?.toString(),
              let bytes = raw.data(using: .utf8), let reply = try? JSONDecoder().decode(Wrapper<Catalog>.self, from: bytes),
              reply.ok, let catalog = reply.value, catalog.contractVersion == contractVersion else {
            throw BridgeIssue(message: "Game engine catalog could not load.")
        }
        self.catalog = catalog
        encoder.outputFormatting = [.sortedKeys]
    }
    func getCatalog() -> Catalog { catalog }
    func getMissionProgress(state: CampaignState) throws -> MissionProgress { try invoke("guidance.getMissionProgress", [json(state)]) }
    func getSeasonAssessment(state: CampaignState) -> EngineResult<SeasonAssessment> { result("strategic.getSeasonAssessment") { [try json(state)] } }
    func getLegacySeasonResult(state: CampaignState) -> EngineResult<SeasonResult> { result("legacy.getSeasonResult") { [try json(state)] } }
    func getPreviousSeasonResult(state: CampaignState) -> EngineResult<SeasonResult> { result("previous.getSeasonResult") { [try json(state)] } }
    func previewPlan(state: CampaignState, plan: MonthlyPlan) -> EngineResult<PlanningPreview> { result("guidance.previewPlan") { [try json(state), try json(plan)] } }
    func getBriefing(state: CampaignState) throws -> ScenarioBriefing { try invoke("guidance.getBriefing", [json(state)]) }
    func previewChoice(state: CampaignState, choiceId: String) -> EngineResult<DecisionPreview> { result("guidance.previewChoice") { [try json(state), choiceId] } }
    private func json<T: Encodable>(_ object: T) throws -> Any {
        try JSONSerialization.jsonObject(with: encoder.encode(object), options: [.fragmentsAllowed])
    }
    private func invoke<T: Decodable>(_ name: String, _ args: [Any]) throws -> T {
        let input = try JSONSerialization.data(withJSONObject: args, options: [.sortedKeys, .fragmentsAllowed])
        guard let function = context.objectForKeyedSubscript("rushHourInvoke"), !function.isUndefined,
              let raw = function.call(withArguments: [name, String(decoding: input, as: UTF8.self)])?.toString(),
              context.exception == nil, let bytes = raw.data(using: .utf8) else { throw BridgeIssue(message: "Game engine is unavailable.") }
        let reply = try decoder.decode(Wrapper<T>.self, from: bytes)
        guard reply.ok, let value = reply.value else { throw BridgeIssue(message: reply.error?.message ?? "Game engine request failed.") }
        return value
    }
    private func result<T: Decodable>(_ name: String, _ args: () throws -> [Any]) -> EngineResult<T> {
        do {
            let reply: Wrapper<T> = try invoke(name, try args())
            if reply.ok, let value = reply.value { return .success(value) }
            return .failure(EngineFailure(code: EngineErrorCode(rawValue: reply.error?.code ?? "") ?? .bridgeError,
                                          message: reply.error?.message ?? "Game engine request failed."))
        } catch { return .failure(EngineFailure(code: .bridgeError, message: "Game engine data could not be read.")) }
    }
    func createCampaign(setup: ScenarioSetup) -> EngineResult<CampaignState> { result(scenarioFirst ? "strategic.createCampaign" : "createCampaign") { [try json(setup)] } }
    func getForecast(state: CampaignState) throws -> Forecast { try invoke("getForecast", [json(state)]) }
    func beginPlanning(state: CampaignState) -> EngineResult<CampaignState> { result("beginPlanning") { [try json(state)] } }
    func submitMonthlyPlan(state: CampaignState, plan: MonthlyPlan) -> EngineResult<CampaignState> { result("submitMonthlyPlan") { [try json(state), try json(plan)] } }
    func advance(state: CampaignState, until: String) -> EngineResult<AdvanceResult> { result("advance") { [try json(state), ["until": until]] } }
    func applyAdjustment(state: CampaignState, adjustmentId: String) -> EngineResult<CampaignState> { result("applyAdjustment") { [try json(state), adjustmentId] } }
    func resolveChoice(state: CampaignState, eventId: String, choiceId: String) -> EngineResult<CampaignState> { result("resolveChoice") { [try json(state), eventId, choiceId] } }
    func continueToNextMonth(state: CampaignState) -> EngineResult<CampaignState> { result("continueToNextMonth") { [try json(state)] } }
    func getSeasonResult(state: CampaignState) -> EngineResult<SeasonResult> { result("getSeasonResult") { [try json(state)] } }
    func summarizeRun(state: CampaignState, savedAtIso: String?) -> EngineResult<RunSummary> { result("summarizeRun") { [try json(state), savedAtIso as Any? ?? NSNull()] } }
    func restart(state: CampaignState, mode: String) -> EngineResult<CampaignState> { result("restart") { [try json(state), mode] } }
    func serialize(state: CampaignState, history: [RunSummary], savedAtIso: String) throws -> String { try invoke("serialize", [json(state), json(history), savedAtIso]) }
    func deserialize(json: String) -> EngineResult<RestoredCampaign> { result("deserialize") { [json] } }
}
