import Foundation

/// Authored fixtures for adapter acceptance; T06 replaces prose, not lifecycle semantics.
struct ScriptedEngine: RushHourEngine {
    let contractVersion = "1.0.0"
    let engineVersion = "scripted-swift-1"
    static let contentVersion = "adapter-fixtures-1"
    static let months = ["oct", "nov", "dec", "jan"]
    static let pickup = MonthlyPlan(purchasing: "standard", backupSupplier: false, staffingHours: 3, training: true, priceAdjustPct: 0, promotion: "none", promotionBudget: 0, cashReserve: 0)
    static let floor = MonthlyPlan(purchasing: "standard", backupSupplier: false, staffingHours: 3, training: false, priceAdjustPct: 0, promotion: "none", promotionBudget: 0, cashReserve: 0)
    static func plan(for id: String) -> MonthlyPlan? {
        switch id { case "support_pickup": pickup; case "steady_floor": floor; default: nil }
    }
    static let initial = Metrics(cash: 5000, popularity: 40, reviews: 3.5, profitMonth: 0, profitSeason: 0, stockServings: 50, staffMorale: 60, supplierTrust: 60, avgWaitMinutes: 8, wastePct: 5)
    private var weights: ScoringWeights { ScoringWeights(reviews: 0.25, profit: 0.25, popularity: 0.25, goal: 0.25) }
    static var defaultSetup: ScenarioSetup { ScenarioSetup(contractVersion: "1.0.0", situationId: "sta_weekend", challenge: "staffing_capacity", cuisineLabel: "Neighborhood food", goal: "service_quality", constraint: "staff", volatility: "steady", skin: "small_restaurant", seed: nil) }

    func getCatalog() -> Catalog {
        Catalog(contractVersion: contractVersion,
            challenges: [EngineOption(id: "staffing_capacity", label: "A small team", keywords: ["staff", "capacity"])],
            situations: [SituationInfo(id: "sta_weekend", challenge: "staffing_capacity", title: "A small team. A busy weekend.", summary: "An authored staffing preview, October to January.", keywords: ["weekend"], startingHighlights: ["Prototype values", "Same choices, same outcome"])],
            goals: [EngineOption(id: "service_quality", label: "Care for service")],
            constraints: [EngineOption(id: "staff", label: "Small staff")],
            volatilities: [EngineOption(id: "steady", label: "Scripted season")], scoringWeights: weights)
    }
    private func failure<T>(_ code: EngineErrorCode, _ message: String) -> EngineResult<T> { .failure(EngineFailure(code: code, message: message)) }
    private func supports(_ s: ScenarioSetup) -> Bool {
        s.contractVersion == contractVersion && s.situationId == "sta_weekend" && s.challenge == "staffing_capacity" && s.goal == "service_quality" && s.constraint == "staff" && s.volatility == "steady" && ["food_truck", "small_restaurant", "large_restaurant"].contains(s.skin)
    }
    private func hash(_ text: String) -> UInt32 { text.utf8.reduce(2166136261) { ($0 ^ UInt32($1)) &* 16777619 } }
    func createCampaign(setup: ScenarioSetup) -> EngineResult<CampaignState> {
        guard setup.contractVersion == contractVersion else { return failure(.unsupportedVersion, "Unsupported contract version.") }
        guard supports(setup) else { return failure(.invalidSetup, "Choose the catalog's scripted staffing situation.") }
        let seed = setup.seed ?? hash([setup.situationId, setup.challenge, setup.cuisineLabel, setup.goal, setup.constraint, setup.volatility, setup.skin].joined(separator: "|"))
        return .success(CampaignState(contractVersion: contractVersion, campaignId: "scripted-\(seed)", runNumber: 1, setup: setup, seed: seed, rngCursor: 0, month: "oct", week: 1, day: 1, phase: "forecast", metrics: Self.initial, commitments: [], ledger: [], decisionHistory: [], availableAdjustments: [], monthReviews: [], internal: .object(["contentVersion": .string(Self.contentVersion)])))
    }
    private func valid(_ s: CampaignState) -> Bool {
        guard case .object(let data) = s.internal,
              (0...1_000_000).contains(s.metrics.cash), (0...1_000_000).contains(s.metrics.profitSeason),
              (0...100).contains(s.metrics.popularity), (1...5).contains(s.metrics.reviews),
              (0...100).contains(s.metrics.staffMorale), s.plan == nil || s.plan == Self.pickup || s.plan == Self.floor
        else { return false }
        return supports(s.setup) && s.contractVersion == contractVersion && data["contentVersion"] == .string(Self.contentVersion) && Self.months.contains(s.month) && s.week == 1 && (1...3).contains(s.day) && s.runNumber > 0 && s.rngCursor == 0 && ["forecast", "planning", "running", "awaiting_choice", "month_review", "complete"].contains(s.phase)
    }
    private func transition(_ state: CampaignState, from: String, to: String) -> EngineResult<CampaignState> {
        guard valid(state) else { return failure(.corruptSave, "State is not a supported scripted campaign.") }
        guard state.phase == from else { return failure(.wrongPhase, "Expected \(from).") }
        var next = state; next.phase = to; return .success(next)
    }
    func getForecast(state: CampaignState) -> Forecast {
        Forecast(month: state.month, role: "Authored prototype forecast", demandOutlook: "growing", expectedLoadPct: 80, knownEvents: ["One team decision this month"], risks: ["Pickup and dining share a team"], commitmentsDue: [], reliability: "high")
    }
    func beginPlanning(state: CampaignState) -> EngineResult<CampaignState> { transition(state, from: "forecast", to: "planning") }
    func submitMonthlyPlan(state: CampaignState, plan: MonthlyPlan) -> EngineResult<CampaignState> {
        transition(state, from: "planning", to: "running").flatMap { next in
            guard plan == Self.pickup || plan == Self.floor else { return failure(.invalidPlan, "Only the two catalog presentation presets are supported.") }
            var next = next; next.plan = plan
            if case .object(var data) = next.internal {
                var plans: [EngineJSON] = []
                if case .array(let existing) = data["plans"] { plans = existing }
                plans.append(.string(plan == Self.pickup ? "support_pickup" : "steady_floor"))
                data["plans"] = .array(plans); next.internal = .object(data)
            }
            return .success(next)
        }
    }
    private func card(_ state: CampaignState) -> DecisionCard {
        DecisionCard(eventId: "staffing.\(state.month).pickup", templateId: "staffing.pickup", title: "Your team needs you.", body: "Can you help Sam at pickup?", urgency: "important", whyNow: "An authored service checkpoint.", choices: [
            DecisionChoice(id: "help_pickup", label: "I’ll help at pickup", detail: "Give Sam a hand.", hints: ["Authored service-support outcome"], enabled: true),
            DecisionChoice(id: "keep_stations", label: "Let’s keep our stations", detail: "Keep dining covered.", hints: ["Authored steady-floor outcome"], enabled: true)])
    }
    func advance(state: CampaignState, until: String) -> EngineResult<AdvanceResult> {
        guard valid(state), state.plan != nil else { return failure(state.phase == "running" ? .corruptSave : .wrongPhase, "Advance needs a running plan.") }
        guard state.phase == "running" else { return failure(.wrongPhase, "Resolve the current stop first.") }
        guard ["next_day", "next_week", "next_stop"].contains(until) else { return failure(.wrongPhase, "Unknown advance request.") }
        var next = state
        let resolved = state.decisionHistory.contains { $0.month == state.month }
        let stop: String
        if !resolved && state.day == 1 && until == "next_day" { next.day = 2; stop = "day_done" }
        else if !resolved { next.day = 2; next.phase = "awaiting_choice"; next.pendingDecision = card(next); stop = "decision" }
        else {
            next.day = 3; finishMonth(&next); stop = next.phase == "complete" ? "season_complete" : "month_review"
        }
        let snapshot = SceneSnapshot(month: next.month, week: 1, day: next.day, arrivalGroups: 2, queueLength: stop == "decision" ? 3 : 1, waitMinutes: next.metrics.avgWaitMinutes, occupiedSlots: 2, totalSlots: 4, unavailableDishes: [], backlogStations: stop == "decision" ? ["pickup"] : [], departures: [SceneDeparture(reaction: "neutral", count: 1)])
        return .success(AdvanceResult(state: next, snapshots: [snapshot], observations: [Observation(id: "\(next.month).\(next.day).\(stop)", month: next.month, week: 1, text: "Scripted presentation checkpoint; values are authored.", severity: "info")], stoppedBecause: stop))
    }
    func applyAdjustment(state: CampaignState, adjustmentId: String) -> EngineResult<CampaignState> {
        guard state.phase == "running" else { return failure(.wrongPhase, "Adjustments require running service.") }
        return failure(.unknownAdjustment, "This prototype offers no mid-service adjustments.")
    }
    func resolveChoice(state: CampaignState, eventId: String, choiceId: String) -> EngineResult<CampaignState> {
        transition(state, from: "awaiting_choice", to: "running").flatMap { next in
            guard let pending = state.pendingDecision, pending.eventId == eventId, let choice = pending.choices.first(where: { $0.id == choiceId && $0.enabled }), ["help_pickup", "keep_stations"].contains(choiceId) else { return failure(.unknownChoice, "Choose an enabled option from the pending event.") }
            var next = next
            next.decisionHistory.append(DecisionRecord(eventId: eventId, templateId: pending.templateId, month: state.month, week: 1, choiceId: choiceId, choiceLabel: choice.label, resultSummary: choiceId == "help_pickup" ? "Sam gets support at pickup." : "Dining keeps its stations."))
            next.pendingDecision = nil; return .success(next)
        }
    }
    private func finishMonth(_ state: inout CampaignState) {
        // Four explicit outcome fixtures: [pickup+help, pickup+stations, floor+help, floor+stations].
        let index = (state.plan == Self.pickup ? 0 : 2) + (state.decisionHistory.last?.choiceId == "help_pickup" ? 0 : 1)
        let profit = [120, 80, 100, 160][index]
        let reviews = [4.4, 3.8, 4.1, 4.0][index]
        let start = state.metrics
        state.metrics.cash += profit; state.metrics.profitMonth = profit; state.metrics.profitSeason += profit
        state.metrics.reviews = reviews; state.metrics.staffMorale = [80, 65, 75, 70][index]; state.metrics.avgWaitMinutes = [4, 8, 6, 7][index]
        let ledgerId = "\(state.month).authored-outcome"
        state.ledger.append(LedgerEntry(id: ledgerId, month: state.month, week: 1, day: 3, kind: "event", cashDelta: profit, profitDelta: profit, cause: "Authored prototype outcome, not simulated revenue.", sourceId: state.decisionHistory.last?.eventId))
        state.monthReviews.append(MonthReview(month: state.month, revenue: 0, profit: profit, cashStart: start.cash, cashEnd: state.metrics.cash, popularityStart: start.popularity, popularityEnd: state.metrics.popularity, reviewsStart: start.reviews, reviewsEnd: reviews, explanations: [Explanation(id: ledgerId, metric: "profit", summary: "Scripted prototype value; no sales simulation.", causes: [ExplanationCause(label: "Authored plan/choice result", amount: profit, ledgerIds: [ledgerId])])], carriedForward: [], nextMonthRisks: state.month == "jan" ? [] : ["Next month's team decision"]))
        state.phase = state.month == "jan" ? "complete" : "month_review"
    }
    func continueToNextMonth(state: CampaignState) -> EngineResult<CampaignState> {
        transition(state, from: "month_review", to: "forecast").flatMap { next in
            guard let i = Self.months.firstIndex(of: state.month), i < 3 else { return failure(.wrongPhase, "The season has ended.") }
            var next = next; next.month = Self.months[i + 1]; next.day = 1; next.plan = nil; next.metrics.profitMonth = 0; return .success(next)
        }
    }
    func getSeasonResult(state: CampaignState) -> EngineResult<SeasonResult> {
        guard valid(state), state.phase == "complete", state.monthReviews.count == 4 else { return failure(.wrongPhase, "Finish all four months first.") }
        let supported = state.decisionHistory.filter { $0.choiceId == "help_pickup" }.count >= 2
        return .success(SeasonResult(campaignId: state.campaignId, runNumber: state.runNumber, seed: state.seed, setup: state.setup, final: state.metrics, monthlyProfit: state.monthReviews.map { MonthlyProfit(month: $0.month, profit: $0.profit, cashEnd: $0.cashEnd) }, score: SeasonScore(total: supported ? 80 : 65, reviews: supported ? 80 : 65, profit: supported ? 80 : 65, popularity: supported ? 80 : 65, goal: supported ? 80 : 65, weights: weights, cappedByCashCrisis: false), goalOutcome: GoalOutcome(achieved: supported, headline: supported ? "A supported team" : "A steady dining room", details: ["Authored prototype ending; not a production score."]), highlights: state.decisionHistory.map(\.resultSummary)))
    }
    func summarizeRun(state: CampaignState, savedAtIso: String?) -> EngineResult<RunSummary> {
        getSeasonResult(state: state).map { RunSummary(runId: "\(state.campaignId).\(state.runNumber)", savedAtIso: savedAtIso, result: $0) }
    }
    func restart(state: CampaignState, mode: String) -> EngineResult<CampaignState> {
        guard valid(state) else { return failure(.corruptSave, "Invalid campaign.") }
        guard mode == "retry_season" else { return failure(.invalidSetup, "New version is unavailable: seeds do not change this authored story.") }
        guard state.runNumber < Int.max else { return failure(.corruptSave, "Run number exhausted.") }
        return createCampaign(setup: state.setup).map { fresh in var fresh = fresh; fresh.runNumber = state.runNumber + 1; return fresh }
    }
    func serialize(state: CampaignState, history: [RunSummary], savedAtIso: String) throws -> String {
        let file = SaveFile(format: "rushhour-save", contractVersion: contractVersion, engineVersion: engineVersion, savedAtIso: savedAtIso, campaign: state, history: history)
        let encoder = JSONEncoder(); encoder.outputFormatting = [.sortedKeys]
        return String(decoding: try encoder.encode(file), as: UTF8.self)
    }
    func deserialize(json: String) -> EngineResult<RestoredCampaign> {
        guard let data = json.data(using: .utf8), let file = try? JSONDecoder().decode(SaveFile.self, from: data), file.format == "rushhour-save" else { return failure(.corruptSave, "Unreadable save.") }
        guard file.contractVersion == contractVersion, file.engineVersion == engineVersion else { return failure(.unsupportedVersion, "Save belongs to another engine version.") }
        guard case .object(let privateData) = file.campaign.internal, privateData["contentVersion"] == .string(Self.contentVersion) else { return failure(.unsupportedVersion, "Unsupported content version.") }
        guard replayMatches(file.campaign) else { return failure(.corruptSave, "Save does not match a valid scripted replay.") }
        return .success(RestoredCampaign(state: file.campaign, history: file.history))
    }
    private func replayMatches(_ state: CampaignState) -> Bool {
        guard valid(state), state.decisionHistory.count <= 4, state.monthReviews.count <= 4 else { return false }
        do {
            var replay = try createCampaign(setup: state.setup).get(); replay.runNumber = state.runNumber
            for i in 0..<4 {
                if replay.month == state.month && state.phase == "forecast" { break }
                replay = try beginPlanning(state: replay).get()
                if replay.month == state.month && state.phase == "planning" { break }
                // Prior plan is recorded privately, so replay can validate complete saves.
                guard case .object(let privateData) = state.internal,
                      case .array(let plans) = privateData["plans"], plans.indices.contains(i),
                      case .string(let planID) = plans[i], let plan = Self.plan(for: planID) else { return false }
                replay = try submitMonthlyPlan(state: replay, plan: plan).get()
                if replay.month == state.month && state.phase == "running" && state.day == 1 { break }
                if replay.month == state.month && state.phase == "running" && state.day == 2 && state.decisionHistory.count == i {
                    replay = try advance(state: replay, until: "next_day").get().state; break
                }
                replay = try advance(state: replay, until: "next_stop").get().state
                if replay.month == state.month && state.phase == "awaiting_choice" { break }
                guard state.decisionHistory.indices.contains(i) else { return false }
                let choice = state.decisionHistory[i]
                replay = try resolveChoice(state: replay, eventId: choice.eventId, choiceId: choice.choiceId).get()
                if replay.month == state.month && state.phase == "running" { break }
                replay = try advance(state: replay, until: "next_stop").get().state
                if replay.month == state.month { break }
                replay = try continueToNextMonth(state: replay).get()
            }
            // Verify owned private fields while retaining any unknown JSON fields unchanged.
            guard case .object(let expected) = replay.internal, case .object(let actual) = state.internal,
                  expected.allSatisfy({ actual[$0.key] == $0.value }),
                  actual["plans"] == expected["plans"] else { return false }
            replay.internal = state.internal
            return replay == state
        } catch { return false }
    }
}
