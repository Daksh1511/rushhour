import SwiftUI

enum AppRoute: String, Hashable, Codable {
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
            guard !restoring, path.count < oldValue.count else { return }
            guard canEdit else { restoring = true; path = oldValue; restoring = false; return }
            if let route = path.last, let saved = checkpoints[route] {
                campaign = saved; resumeRoute = route; commandError = nil
            }
            saveProgress()
        }
    }
    @Published private(set) var loadState: LoadState = .loading
    @Published private(set) var preview: CampaignPreviewData?
    @Published var selectedSituationID = "sta_weekend"
    @Published private(set) var selectedPlanID: String?
    @Published private(set) var draftPlan: MonthlyPlan?
    @Published private(set) var selectedChoiceID: String?
    @Published var restaurantMovement = true {
        didSet {
            guard !restoring, oldValue != restaurantMovement else { return }
            guard canEdit else { restoring = true; restaurantMovement = oldValue; restoring = false; return }
            saveProgress()
        }
    }
    @Published private(set) var history: [ArchivedSeason] = []
    @Published private(set) var isSaving = false
    @Published private(set) var saveIssue: SaveProblem?
    @Published private(set) var canRestoreBackup = false
    @Published private(set) var savingEnabled: Bool
    @Published private(set) var saveNotice: String?
    private let store: LocalSaveStore?
    private var sessionID: String?
    private var restoring = false
    private var saveLoaded = false
    private var pendingData: Data?
    private var backupData: Data?
    private var writerTask: Task<Void, Never>?
    var canEdit: Bool { !isSaving && saveIssue == nil }

    @Published private(set) var campaign: CampaignState?
    @Published private(set) var commandError: String?
    private let engine: any RushHourEngine
    private var checkpoints: [AppRoute: CampaignState] = [:]
    private var monthStarts: [String: CampaignState] = [:]
    let usesTeammateEngine: Bool
    private var resumeRoute: AppRoute = .scenario
    private let source: any CampaignDataSource
    private var loading = false
    private var hasLoaded = false

    init(source: any CampaignDataSource, engine: any RushHourEngine, store: LocalSaveStore? = nil, usesTeammateEngine: Bool = false) {
        self.usesTeammateEngine = usesTeammateEngine
        self.source = source; self.engine = engine; self.store = store; savingEnabled = store != nil
    }
    var situations: [SituationInfo] { engine.getCatalog().situations }
    var situationCategories: [EngineOption] { engine.getCatalog().challenges }
    var situationTitle: String { situations.first { $0.id == (campaign?.setup.situationId ?? selectedSituationID) }?.title ?? "Your restaurant" }
    var earlierMonths: [String] {
        guard let month = campaign?.month, let index = ScriptedEngine.months.firstIndex(of: month) else { return [] }
        if usesTeammateEngine { return ScriptedEngine.months.prefix(index).filter { monthStarts[$0] != nil } }
        guard engine is any EarlierMonthRestarting else { return [] }
        return Array(ScriptedEngine.months.prefix(index))
    }
    static func displayMonth(_ id: String) -> String { ["oct": "October", "nov": "November", "dec": "December", "jan": "January"][id] ?? id }
    func restartEarlierMonth(_ month: String) {
        guard canEdit, let state = campaign else { return }
        let result: EngineResult<CampaignState>
        if usesTeammateEngine, earlierMonths.contains(month), let saved = monthStarts[month] { result = .success(saved) }
        else if let restartable = engine as? any EarlierMonthRestarting { result = restartable.restartMonth(state: state, month: month) }
        else { return }
        accept(result) { restored in
            if usesTeammateEngine, let index = ScriptedEngine.months.firstIndex(of: month) {
                monthStarts = monthStarts.filter { ScriptedEngine.months.firstIndex(of: $0.key).map { $0 <= index } ?? false }
            }
            // Completed seasons stay in History; an edited branch gets a new session identity.
            if state.phase == "complete" { sessionID = UUID().uuidString }
            campaign = restored; selectedPlanID = nil; draftPlan = nil; selectedChoiceID = nil; checkpoints = [:]
            show(.scenario, reset: true); saveProgress()
        }
    }
    var monthName: String { ["oct": "October", "nov": "November", "dec": "December", "jan": "January"][campaign?.month ?? "oct"]! }
    var chapter: StoryMonth? { campaign.flatMap { SeasonStory.month($0.month) } }
    var plans: [StoryPlan] {
        if usesTeammateEngine { return [StoryPlan(id: "steady_floor", title: "Standard staffing", detail: "Use standard purchasing and staffing, with no promotion or training."), StoryPlan(id: "support_pickup", title: "Add staff training", detail: "Use the standard plan and include staff training.")] }
        return SeasonStory.plans(month: campaign?.month ?? "oct")
    }
    var planPreview: EngineResult<PlanningPreview>? {
        guard usesTeammateEngine, let state = campaign, let plan = draftPlan,
              let guidance = engine as? any PlayerGuidanceProviding else { return nil }
        return guidance.previewPlan(state: state, plan: plan)
    }
    var canSubmitPlan: Bool {
        guard usesTeammateEngine else { return selectedPlan != nil }
        guard let preview = planPreview else { return false }
        if case .success = preview { return true }; return false
    }
    func updatePlan(_ change: (inout MonthlyPlan) -> Void) {
        guard usesTeammateEngine, canEdit, path.last == .planning, campaign?.phase == "planning", var plan = draftPlan else { return }
        change(&plan); draftPlan = plan; selectedPlanID = "steady_floor"; saveProgress()
    }
    var selectedPlan: StoryPlan? { plans.first { $0.id == selectedPlanID } }
    var selectedChoice: DecisionChoice? { campaign?.pendingDecision?.choices.first { $0.id == selectedChoiceID } }
    var forecast: Forecast? { campaign.flatMap { try? engine.getForecast(state: $0) } }
    var briefing: ScenarioBriefing? {
        guard usesTeammateEngine, let state = campaign, let guidance = engine as? any PlayerGuidanceProviding else { return nil }
        return try? guidance.getBriefing(state: state)
    }
    var choicePreview: DecisionPreview? {
        guard usesTeammateEngine, let state = campaign, let id = selectedChoiceID,
              let guidance = engine as? any PlayerGuidanceProviding else { return nil }
        return try? guidance.previewChoice(state: state, choiceId: id).get()
    }
    var seasonResult: SeasonResult? { campaign.flatMap { try? engine.getSeasonResult(state: $0).get() } }
    var missionProgress: MissionProgress? {
        guard usesTeammateEngine, let state = campaign, let guide = engine as? any PlayerGuidanceProviding else { return nil }
        return try? guide.getMissionProgress(state: state)
    }
    var seasonAssessment: SeasonAssessment? {
        guard usesTeammateEngine, let state = campaign, let guide = engine as? any PlayerGuidanceProviding else { return nil }
        return try? guide.getSeasonAssessment(state: state).get()
    }
    func choicePreview(for choiceID: String) -> DecisionPreview? {
        guard usesTeammateEngine, let state = campaign, let guide = engine as? any PlayerGuidanceProviding else { return nil }
        return try? guide.previewChoice(state: state, choiceId: choiceID).get()
    }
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
            if result != nil && !saveLoaded { await loadSavedProgress() }
        } catch is CancellationError {
            // A later appearance may retry a cancelled initial load.
            hasLoaded = false
        } catch {
            loadState = .failed
            hasLoaded = true
        }
    }

    func startPreview() {
        guard preview != nil, canEdit else { return }
        if campaign != nil { restoring = true; path = [resumeRoute]; restoring = false; saveProgress(); return }
        newSeason()
    }
    func newSeason() {
        guard campaign == nil || campaign?.phase == "complete" else { return }
        startSituation(selectedSituationID)
    }
    /// Called only after the player confirms replacing an active season.
    func changeSituation(_ id: String) {
        guard campaign != nil else { return }
        startSituation(id)
    }
    private func startSituation(_ id: String) {
        guard preview != nil, canEdit, let choice = situations.first(where: { $0.id == id }) else { return }
        var setup = ScriptedEngine.defaultSetup
        setup.situationId = choice.id; setup.challenge = choice.challenge
        // Keep the current session and History intact if the engine rejects the new setup.
        accept(engine.createCampaign(setup: setup)) { state in
            archiveCompletedSeason()
            selectedSituationID = id; sessionID = UUID().uuidString
            campaign = state; selectedPlanID = nil; draftPlan = nil; selectedChoiceID = nil; checkpoints = [:]
            monthStarts = usesTeammateEngine ? [state.month: state] : [:]
            show(.scenario, reset: true)
            saveProgress()
        }
    }
    func chooseAnotherSituation() {
        guard canEdit, campaign?.phase == "complete" else { return }
        archiveCompletedSeason()
        campaign = nil; sessionID = nil; checkpoints = [:]; monthStarts = [:]; selectedPlanID = nil; draftPlan = nil; selectedChoiceID = nil
        restoring = true; path = []; restoring = false
        saveProgress()
    }
    func selectPlan(_ id: String) {
        guard canEdit, path.last == .planning, campaign?.phase == "planning", ScriptedEngine.plan(for: id) != nil else { return }
        if selectedPlanID != id { selectedChoiceID = nil }
        selectedPlanID = id
        if usesTeammateEngine { draftPlan = ScriptedEngine.plan(for: id) }
        saveProgress()
    }
    func selectChoice(_ id: String) {
        guard canEdit, path.last == .decision, campaign?.pendingDecision?.choices.contains(where: { $0.id == id && $0.enabled }) == true else { return }
        selectedChoiceID = id
        saveProgress()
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
        restoring = true
        if reset { path = [route] } else { path.append(route) }
        restoring = false
    }
    func open(_ route: AppRoute) {
        guard canEdit else { return }
        if [.history, .settings].contains(route) { if path.last != route { path.append(route); saveProgress() }; return }
        guard let state = campaign, path.last != route else { return }
        switch (path.last, route) {
        case (.scenario, .forecast): show(route)
        case (.forecast, .planning):
            accept(engine.beginPlanning(state: state)) {
                campaign = $0
                if usesTeammateEngine && draftPlan == nil { draftPlan = ScriptedEngine.floor; selectedPlanID = "steady_floor" }
                show(route)
            }
        case (.planning, .service):
            guard let id = selectedPlanID, let plan = usesTeammateEngine ? draftPlan : ScriptedEngine.plan(for: id) else { return }
            if usesTeammateEngine && !canSubmitPlan { return }
            accept(engine.submitMonthlyPlan(state: state, plan: plan)) { campaign = $0; show(route) }
        case (.service, .decision):
            accept(engine.advance(state: state, until: "next_stop")) {
                campaign = $0.state; selectedChoiceID = nil
                if $0.state.phase == "month_review" { checkpoints = [:]; show(.review, reset: true) }
                else { show(route) }
            }
        case (.decision, .feedback):
            guard let id = selectedChoiceID, let event = state.pendingDecision?.eventId else { return }
            accept(engine.resolveChoice(state: state, eventId: event, choiceId: id)) { campaign = $0; checkpoints = [:]; show(route, reset: true) }
        case (.feedback, .review):
            accept(engine.advance(state: state, until: "next_stop")) {
                campaign = $0.state; selectedChoiceID = nil; checkpoints = [:]
                show($0.state.phase == "awaiting_choice" ? .decision : route, reset: true)
            }
        case (.review, .scenario):
            accept(engine.continueToNextMonth(state: state)) {
                campaign = $0; selectedPlanID = nil; draftPlan = nil; selectedChoiceID = nil; checkpoints = [:]
                if usesTeammateEngine { monthStarts[$0.month] = $0 }
                show(route, reset: true)
            }
        case (.review, .results):
            if state.phase == "month_review" && state.month == "jan" {
                accept(engine.continueToNextMonth(state: state)) { completed in
                    accept(engine.getSeasonResult(state: completed)) { _ in campaign = completed; checkpoints = [:]; show(route, reset: true) }
                }
            } else { accept(engine.getSeasonResult(state: state)) { _ in show(route, reset: true) } }
        default: return
        }
        if commandError == nil { saveProgress() }
    }
    func returnHome() { guard canEdit else { return }; commandError = nil; path.removeAll() }

    private func archiveCompletedSeason() {
        guard let campaign, campaign.phase == "complete", let sessionID,
              !history.contains(where: { $0.id == sessionID }),
              let result = try? engine.getSeasonResult(state: campaign).get() else { return }
        let date = ISO8601DateFormatter().string(from: Date())
        guard let json = try? engine.serialize(state: campaign, history: [], savedAtIso: date) else { return }
        history.append(ArchivedSeason(id: sessionID, completedAt: date, engineSave: json, result: result))
    }
    private func snapshot() throws -> LocalArchive {
        let date = ISO8601DateFormatter().string(from: Date())
        var session: StoredSession?
        if let campaign, let sessionID {
            session = StoredSession(id: sessionID, engineSave: try engine.serialize(state: campaign, history: [], savedAtIso: date),
                path: path.map(\.rawValue), resumeRoute: resumeRoute.rawValue,
                selectedPlanID: selectedPlanID, selectedChoiceID: selectedChoiceID,
                checkpoints: try Dictionary(uniqueKeysWithValues: checkpoints.map { ($0.key.rawValue, try engine.serialize(state: $0.value, history: [], savedAtIso: date)) }),
                monthStarts: usesTeammateEngine ? try Dictionary(uniqueKeysWithValues: monthStarts.map { ($0.key, try engine.serialize(state: $0.value, history: [], savedAtIso: date)) }) : nil,
                draftPlan: usesTeammateEngine ? draftPlan : nil)
        }
        return LocalArchive(session: session, history: history, restaurantMovement: restaurantMovement)
    }
    private func state(from json: String) throws -> CampaignState {
        switch engine.deserialize(json: json) {
        case .success(let restored):
            guard restored.history.isEmpty else { throw SaveProblem.invalid }; return restored.state
        case .failure(let failure): throw failure.code == .unsupportedVersion ? SaveProblem.unsupported : SaveProblem.invalid
        }
    }
    /// Historical scores must be checked with the engine that created them. Version
    /// 1.0.2 changes mission wording and high-start rating targets.
    private func matchesArchivedResult(_ item: ArchivedSeason, state: CampaignState) -> Bool {
        struct Header: Decodable { let engineVersion: String }
        guard let data = item.engineSave.data(using: .utf8), let header = try? JSONDecoder().decode(Header.self, from: data) else { return false }
        if usesTeammateEngine && ["1.0.0", "1.0.1"].contains(header.engineVersion) {
            guard let legacy = engine as? any LegacySeasonEvaluating else { return false }
            return (try? legacy.getLegacySeasonResult(state: state).get()) == item.result
        }
        if usesTeammateEngine && header.engineVersion == "1.0.2" {
            guard let previous = engine as? any PreviousSeasonEvaluating else { return false }
            return (try? previous.getPreviousSeasonResult(state: state).get()) == item.result
        }
        return (try? engine.getSeasonResult(state: state).get()) == item.result
    }
    private func validate(_ data: Data) throws -> LocalArchive {
        let archive = try LocalArchive.decode(data)
        guard Set(archive.history.map(\.id)).count == archive.history.count else { throw SaveProblem.invalid }
        for item in archive.history {
            guard UUID(uuidString: item.id) != nil, ISO8601DateFormatter().date(from: item.completedAt) != nil else { throw SaveProblem.invalid }
            let saved = try state(from: item.engineSave)
            guard matchesArchivedResult(item, state: saved) else { throw SaveProblem.invalid }
        }
        guard let session = archive.session else { return archive }
        guard UUID(uuidString: session.id) != nil, let route = AppRoute(rawValue: session.resumeRoute),
              ![.history, .settings].contains(route), session.path.count <= 12,
              session.path.allSatisfy({ AppRoute(rawValue: $0) != nil }) else { throw SaveProblem.invalid }
        let current = try state(from: session.engineSave)
        if usesTeammateEngine {
            guard let snapshots = session.monthStarts, let index = ScriptedEngine.months.firstIndex(of: current.month), Set(snapshots.keys) == Set(ScriptedEngine.months.prefix(index + 1)) else { throw SaveProblem.invalid }
            for (month, json) in snapshots {
                let start = try state(from: json)
                guard start.phase == "forecast", start.month == month, start.campaignId == current.campaignId, start.runNumber == current.runNumber, start.setup == current.setup, current.decisionHistory.starts(with: start.decisionHistory), current.monthReviews.starts(with: start.monthReviews) else { throw SaveProblem.invalid }
            }
        }
        let phases: [AppRoute: [String]] = [.scenario: ["forecast"], .forecast: ["forecast"], .planning: ["planning"], .service: ["running"], .decision: ["awaiting_choice"], .feedback: ["running"], .review: ["month_review", "complete"], .results: ["complete"]]
        guard phases[route]?.contains(current.phase) == true else { throw SaveProblem.invalid }
        if route == .service && current.pendingDecision != nil { throw SaveProblem.invalid }
        if route == .feedback && (current.pendingDecision != nil || current.decisionHistory.last?.month != current.month) { throw SaveProblem.invalid }
        let routePath = session.path.compactMap(AppRoute.init(rawValue:)).filter { ![.history, .settings].contains($0) }
        guard routePath.isEmpty || routePath.last == route else { throw SaveProblem.invalid }
        if [.feedback, .review, .results].contains(route), routePath.count > 1 { throw SaveProblem.invalid }
        let sequence: [AppRoute] = [.scenario, .forecast, .planning, .service, .decision]
        if let first = routePath.first, let start = sequence.firstIndex(of: first), let end = sequence.firstIndex(of: route) {
            guard start <= end, routePath == Array(sequence[start...end]) else { throw SaveProblem.invalid }
        }
        var sawUtility = false
        for value in session.path {
            let item = AppRoute(rawValue: value)!
            if [.history, .settings].contains(item) { sawUtility = true }
            else if sawUtility { throw SaveProblem.invalid }
        }
        for (key, json) in session.checkpoints {
            guard let checkpointRoute = AppRoute(rawValue: key), let allowed = phases[checkpointRoute] else { throw SaveProblem.invalid }
            let checkpoint = try state(from: json)
            guard checkpoint.campaignId == current.campaignId, checkpoint.runNumber == current.runNumber,
                  checkpoint.month == current.month, checkpoint.setup == current.setup,
                  checkpoint.decisionHistory == current.decisionHistory, checkpoint.monthReviews == current.monthReviews,
                  allowed.contains(checkpoint.phase) else { throw SaveProblem.invalid }
        }
        guard let json = session.checkpoints[route.rawValue], try state(from: json) == current,
              routePath.allSatisfy({ session.checkpoints[$0.rawValue] != nil }) else { throw SaveProblem.invalid }
        if let plan = session.selectedPlanID, ScriptedEngine.plan(for: plan) == nil { throw SaveProblem.invalid }
        if let draft = session.draftPlan {
            guard usesTeammateEngine, ["lean", "standard", "stock_up"].contains(draft.purchasing), (1...5).contains(draft.staffingHours), (-10...15).contains(draft.priceAdjustPct), ["none", "weekday_deal", "loyalty_stamp", "local_ads"].contains(draft.promotion), (0...2000).contains(draft.promotionBudget), (0...1000000000).contains(draft.cashReserve) else { throw SaveProblem.invalid }
        }
        if [.service, .decision, .feedback, .review, .results].contains(route) {
            guard let id = session.selectedPlanID, let submittedPlan = (usesTeammateEngine ? (session.draftPlan ?? ScriptedEngine.plan(for: id)) : ScriptedEngine.plan(for: id)), let currentPlan = current.plan else { throw SaveProblem.invalid }
            // The simulation may update the active plan after a decision. The service
            // checkpoint is immediately after submission, before any such changes.
            if !usesTeammateEngine || route == .service {
                guard submittedPlan == currentPlan else { throw SaveProblem.invalid }
            }
        }
        if route == .decision, let choice = session.selectedChoiceID,
           current.pendingDecision?.choices.contains(where: { $0.id == choice && $0.enabled }) != true { throw SaveProblem.invalid }
        if current.phase != "complete", archive.history.contains(where: { $0.id == session.id }) { throw SaveProblem.invalid }
        if current.phase == "complete" {
            guard let archived = archive.history.first(where: { $0.id == session.id }), try state(from: archived.engineSave) == current else { throw SaveProblem.invalid }
            guard matchesArchivedResult(archived, state: current) else { throw SaveProblem.invalid }
        }
        return archive
    }
    private func apply(_ archive: LocalArchive) throws {
        restoring = true; defer { restoring = false }
        restaurantMovement = archive.restaurantMovement; history = archive.history
        campaign = nil; sessionID = nil; checkpoints = [:]; monthStarts = [:]; selectedPlanID = nil; draftPlan = nil; selectedChoiceID = nil; path = []
        if let session = archive.session {
            campaign = try state(from: session.engineSave); sessionID = session.id
            selectedSituationID = campaign?.setup.situationId ?? "sta_weekend"
            checkpoints = try Dictionary(uniqueKeysWithValues: session.checkpoints.map { (AppRoute(rawValue: $0.key)!, try state(from: $0.value)) })
            monthStarts = try Dictionary(uniqueKeysWithValues: (session.monthStarts ?? [:]).map { ($0.key, try state(from: $0.value)) })
            resumeRoute = AppRoute(rawValue: session.resumeRoute)!
            selectedPlanID = session.selectedPlanID; draftPlan = session.draftPlan ?? (usesTeammateEngine ? session.selectedPlanID.flatMap { ScriptedEngine.plan(for: $0) } : nil); selectedChoiceID = session.selectedChoiceID
            if usesTeammateEngine && campaign?.phase == "planning" && draftPlan == nil {
                draftPlan = ScriptedEngine.floor; selectedPlanID = "steady_floor"
            }
            path = session.path.compactMap(AppRoute.init(rawValue:))
        }
    }
    private func loadSavedProgress() async {
        guard let store, savingEnabled else { saveLoaded = true; return }
        isSaving = true; defer { isSaving = false }
        saveIssue = nil; canRestoreBackup = false; backupData = nil
        do {
            let files = try await store.load()
            if let data = files.primary {
                do {
                    let archive = try validate(data)
                    if let backup = files.backup {
                        do { _ = try validate(backup) }
                        catch {
                            guard error as? SaveProblem == .invalid else { throw error }
                            try await store.quarantineInvalidBackup()
                            saveNotice = "An unreadable backup was kept separately. Your current season is intact."
                        }
                    }
                    try await store.authorize(validatedPrimary: data)
                    try apply(archive); saveLoaded = true
                } catch {
                    let issue = (error as? SaveProblem) ?? .invalid
                    if issue == .invalid, let backup = files.backup, (try? validate(backup)) != nil {
                        backupData = backup; canRestoreBackup = true
                    }
                    throw issue
                }
            } else if let backup = files.backup {
                _ = try validate(backup); backupData = backup; canRestoreBackup = true; throw SaveProblem.invalid
            } else {
                try await store.authorize(validatedPrimary: nil); saveLoaded = true
            }
        } catch { saveIssue = (error as? SaveProblem) ?? .unavailable }
    }
    private func saveProgress() {
        guard !restoring else { return }
        archiveCompletedSeason()
        guard savingEnabled, let store, saveLoaded, !isSaving, saveIssue == nil else { return }
        do {
            let data = try snapshot().encoded(); _ = try validate(data)
            pendingData = data; write(data, to: store)
        } catch { saveIssue = (error as? SaveProblem) ?? .invalid }
    }
    private func write(_ data: Data, to store: LocalSaveStore) {
        isSaving = true
        writerTask = Task {
            defer { isSaving = false }
            do { try await store.commit(data); pendingData = nil; saveIssue = nil }
            catch { saveIssue = (error as? SaveProblem) ?? .unavailable }
        }
    }
    func historyChoices(_ entry: ArchivedSeason) -> [DecisionRecord] { (try? state(from: entry.engineSave).decisionHistory) ?? [] }
    func waitForSave() async { await writerTask?.value }
    func retrySave() async {
        guard !isSaving else { return }
        if let data = pendingData, let store { saveIssue = nil; write(data, to: store); await waitForSave() }
        else { await loadSavedProgress() }
    }
    func restoreBackup() async {
        guard !isSaving, let data = backupData, let store else { return }
        isSaving = true; defer { isSaving = false }
        do {
            let archive = try validate(data)
            try await store.recover(validatedBackup: data)
            try apply(archive); saveIssue = nil; saveLoaded = true; backupData = nil; canRestoreBackup = false
            saveNotice = "Restored the previous save. The original file has been kept."
        } catch { saveIssue = (error as? SaveProblem) ?? .unavailable }
    }
    func playWithoutSaving() {
        guard !isSaving else { return }
        savingEnabled = false; saveIssue = nil; canRestoreBackup = false; pendingData = nil
        saveNotice = "Playing without saving. Progress will be lost when you close the app."
    }
}
