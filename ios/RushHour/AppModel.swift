import SwiftUI

enum AppRoute: String, Hashable {
    case scenario, forecast, planning, service, decision, feedback, review, results, history, settings
    var title: String {
        switch self {
        case .scenario: "Your restaurant"
        case .forecast: "Forecast"
        case .planning: "Your plan"
        case .service: "Service"
        case .decision: "Team decision"
        case .feedback: "Sam’s response"
        case .review: "Monthly review"
        case .results: "Season results"
        case .history: "History"
        case .settings: "Settings"
        }
    }
}

@MainActor
final class AppModel: ObservableObject {
    enum LoadState { case loading, ready, empty, failed }
    @Published var path: [AppRoute] = [] {
        didSet {
            if path.count < oldValue.count, let route = path.last, let saved = checkpoints[route] {
                campaign = saved; resumeRoute = route; commandError = nil
            }
        }
    }
    @Published private(set) var loadState: LoadState = .loading
    @Published private(set) var preview: CampaignPreviewData?
    @Published private(set) var selectedPlanID: String?
    @Published private(set) var selectedChoiceID: String?
    @Published var restaurantMovement = true
    @Published private(set) var campaign: CampaignState?
    @Published private(set) var commandError: String?
    private let engine: any RushHourEngine
    private var checkpoints: [AppRoute: CampaignState] = [:]
    private var resumeRoute: AppRoute = .scenario
    private let source: any CampaignDataSource
    private var loading = false
    private var hasLoaded = false

    init(source: any CampaignDataSource, engine: any RushHourEngine) {
        self.source = source; self.engine = engine
    }
    var monthName: String { ["oct": "October", "nov": "November", "dec": "December", "jan": "January"][campaign?.month ?? "oct"]! }
    var chapter: StoryMonth? { campaign.flatMap { SeasonStory.month($0.month) } }
    var plans: [StoryPlan] { SeasonStory.plans(month: campaign?.month ?? "oct") }
    var selectedPlan: StoryPlan? { plans.first { $0.id == selectedPlanID } }
    var selectedChoice: DecisionChoice? { campaign?.pendingDecision?.choices.first { $0.id == selectedChoiceID } }
    var forecast: Forecast? { campaign.map { engine.getForecast(state: $0) } }
    var seasonResult: SeasonResult? { campaign.flatMap { try? engine.getSeasonResult(state: $0).get() } }
    var lockedRoute: Bool { path.last.map { [.feedback, .review, .results].contains($0) } ?? false }

    func load(retry: Bool = false) async {
        guard !loading, retry || !hasLoaded else { return }
        loading = true
        loadState = .loading
        defer { loading = false }
        do {
            let result = try await source.loadPreview()
            try Task.checkCancellation()
            preview = result
            loadState = result == nil ? .empty : .ready
            hasLoaded = true
        } catch is CancellationError {
            // A later appearance may retry a cancelled initial load.
            hasLoaded = false
        } catch {
            loadState = .failed
            hasLoaded = true
        }
    }

    func startPreview() {
        guard preview != nil else { return }
        if campaign != nil { path = [resumeRoute]; return }
        newSeason()
    }
    func newSeason() {
        guard preview != nil else { return }
        accept(engine.createCampaign(setup: ScriptedEngine.defaultSetup)) { state in
            campaign = state; selectedPlanID = nil; selectedChoiceID = nil; checkpoints = [:]
            show(.scenario, reset: true)
        }
    }
    func selectPlan(_ id: String) {
        guard path.last == .planning, campaign?.phase == "planning", ScriptedEngine.plan(for: id) != nil else { return }
        if selectedPlanID != id { selectedChoiceID = nil }
        selectedPlanID = id
    }
    func selectChoice(_ id: String) {
        guard path.last == .decision, campaign?.pendingDecision?.choices.contains(where: { $0.id == id && $0.enabled }) == true else { return }
        selectedChoiceID = id
    }
    private func accept<T>(_ result: EngineResult<T>, _ success: (T) -> Void) {
        switch result {
        case .success(let value): commandError = nil; success(value)
        case .failure(let error): commandError = error.message
        }
    }
    private func show(_ route: AppRoute, reset: Bool = false) {
        if let campaign { checkpoints[route] = campaign }
        resumeRoute = route
        if reset { path = [route] } else { path.append(route) }
    }
    func open(_ route: AppRoute) {
        if [.history, .settings].contains(route) { if path.last != route { path.append(route) }; return }
        guard let state = campaign, path.last != route else { return }
        switch (path.last, route) {
        case (.scenario, .forecast): show(route)
        case (.forecast, .planning):
            accept(engine.beginPlanning(state: state)) { campaign = $0; show(route) }
        case (.planning, .service):
            guard let id = selectedPlanID, let plan = ScriptedEngine.plan(for: id) else { return }
            accept(engine.submitMonthlyPlan(state: state, plan: plan)) { campaign = $0; show(route) }
        case (.service, .decision):
            accept(engine.advance(state: state, until: "next_stop")) { campaign = $0.state; show(route) }
        case (.decision, .feedback):
            guard let id = selectedChoiceID, let event = state.pendingDecision?.eventId else { return }
            accept(engine.resolveChoice(state: state, eventId: event, choiceId: id)) { campaign = $0; checkpoints = [:]; show(route, reset: true) }
        case (.feedback, .review):
            accept(engine.advance(state: state, until: "next_stop")) { campaign = $0.state; checkpoints = [:]; show(route, reset: true) }
        case (.review, .scenario):
            accept(engine.continueToNextMonth(state: state)) { campaign = $0; selectedPlanID = nil; selectedChoiceID = nil; checkpoints = [:]; show(route, reset: true) }
        case (.review, .results):
            accept(engine.getSeasonResult(state: state)) { _ in show(route, reset: true) }
        default: break
        }
    }
    func returnHome() { commandError = nil; path.removeAll() }
}
