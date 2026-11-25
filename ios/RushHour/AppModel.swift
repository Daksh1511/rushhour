import SwiftUI

enum AppRoute: String, Hashable {
    case scenario, forecast, planning, service, decision, review, results, history, settings
    var title: String {
        switch self {
        case .scenario: "Your restaurant"
        case .forecast: "Forecast"
        case .planning: "Your plan"
        case .service: "Service"
        case .decision: "Team decision"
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
    @Published var path: [AppRoute] = []
    @Published private(set) var loadState: LoadState = .loading
    @Published private(set) var preview: CampaignPreviewData?
    @Published private(set) var selectedPlanID: String?
    @Published private(set) var selectedChoiceID: String?
    @Published var restaurantMovement = true
    private let source: any CampaignDataSource
    private var loading = false
    private var hasLoaded = false

    init(source: any CampaignDataSource) { self.source = source }
    var selectedPlan: PlanOption? { preview?.plans.first { $0.id == selectedPlanID } }
    var selectedChoice: TeamChoice? { preview?.choices.first { $0.id == selectedChoiceID } }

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
        selectedPlanID = nil
        selectedChoiceID = nil
        path = [.scenario]
    }
    func selectPlan(_ id: String) {
        guard preview?.plans.contains(where: { $0.id == id && $0.enabled }) == true else { return }
        if selectedPlanID != id { selectedChoiceID = nil }
        selectedPlanID = id
    }
    func selectChoice(_ id: String) {
        guard selectedPlan != nil, preview?.choices.contains(where: { $0.id == id }) == true else { return }
        selectedChoiceID = id
    }
    func open(_ route: AppRoute) {
        guard path.last != route else { return }
        if [.service, .decision, .review, .results].contains(route), selectedPlan == nil { return }
        if [.review, .results].contains(route), selectedChoice == nil { return }
        path.append(route)
    }
    func returnHome() { path.removeAll() }
}
