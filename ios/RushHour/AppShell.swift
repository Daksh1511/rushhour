import SwiftUI

struct AppShell: View {
    @StateObject private var auth = AuthManager()
    @AppStorage("rushhour.auth.choiceMade") private var authChoiceMade = false
    @State private var showAuth = false
    @StateObject private var model: AppModel
    private let switchBrain: (String) -> Void
    @State private var showBrainSwitch = false
    init(engine: any RushHourEngine, usesTeammateEngine: Bool, switchBrain: @escaping (String) -> Void) {
        self.switchBrain = switchBrain
        _model = StateObject(wrappedValue: AppModel(source: AppServices.makeCampaignDataSource(), engine: engine, store: AppServices.makeSaveStore(usesTeammateEngine: usesTeammateEngine), usesTeammateEngine: usesTeammateEngine))
    }
    @State private var showDesignPreview = false
    @State private var selectedHistory: ArchivedSeason?
    @State private var restartMonth: String?
    @State private var showSituations = false
    @State private var pendingSituationID: String?
    @State private var showNotices = false
    @State private var showAdvancedPlan = false
    @State private var showPreviousMonthReviews = false
    @State private var selectedReviewMonth: String?
    @Environment(\.scenePhase) private var phase
    @State private var backgroundSave: UIBackgroundTaskIdentifier = .invalid

    var body: some View {
        NavigationStack(path: $model.path) {
            home
                .navigationTitle("RushHour").navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItemGroup(placement: .topBarTrailing) {
                        Button("History", systemImage: "clock.arrow.circlepath") { model.open(.history) }
                        settingsButton
                    }
                }
                .navigationDestination(for: AppRoute.self) { route in
                    destination(route).navigationTitle(route.title).navigationBarTitleDisplayMode(.inline)
                        .toolbar {
                            if route != .settings {
                                ToolbarItemGroup(placement: .topBarTrailing) {
                                    if model.campaign != nil && route != .history {
                                        Button("Season progress", systemImage: "chart.bar.xaxis") {
                                            selectedReviewMonth = model.campaign?.month
                                            showPreviousMonthReviews = true
                                        }.accessibilityIdentifier("season-progress-button")
                                    }
                                    settingsButton
                                }
                            }
                        }
                        .navigationBarBackButtonHidden([.feedback, .review, .results].contains(route))
                }
        }.tint(RushHourTheme.tomato)
            .disabled(!model.canEdit)
            .overlay {
                if model.isSaving {
                    ZStack {
                        RushHourTheme.cream.opacity(0.75).ignoresSafeArea()
                        ProgressView("Saving progress…").padding(24).background(RushHourTheme.paper, in: RoundedRectangle(cornerRadius: 20))
                    }.accessibilityIdentifier("saving-progress")
                } else if let issue = model.saveIssue {
                    ScreenLayout(eyebrow: "Your saved season", title: "Let’s keep your progress safe.", subtitle: issue.message) {
                        if model.canRestoreBackup {
                            Text("A previous save is available. It may be one step behind. Your original file will be kept.")
                            Button("Use previous save") { Task { await model.restoreBackup() } }.buttonStyle(RushHourPrimaryButton())
                        }
                        Button("Try again") { Task { await model.retrySave() } }.buttonStyle(RushHourPrimaryButton())
                        Button("Play without saving", action: model.playWithoutSaving).frame(minHeight: 44)
                        Text("Playing without saving leaves your existing files untouched.").font(.caption)
                    }.background(RushHourTheme.cream.ignoresSafeArea()).accessibilityIdentifier("save-recovery")
                }
            }
            .onChange(of: phase) { _, value in
                guard value != .active, model.isSaving, backgroundSave == .invalid else { return }
                backgroundSave = UIApplication.shared.beginBackgroundTask(withName: "Save season") {
                    if backgroundSave != .invalid { UIApplication.shared.endBackgroundTask(backgroundSave); backgroundSave = .invalid }
                }
                let token = backgroundSave
                Task {
                    await model.waitForSave()
                    if backgroundSave == token && token != .invalid { UIApplication.shared.endBackgroundTask(token); backgroundSave = .invalid }
                }
            }
            .task {
                await model.load(); await auth.restore()
                #if DEBUG
                let args = ProcessInfo.processInfo.arguments
                let isFixture = args.contains("--memory-only") || args.contains("--fixture") || args.contains("--save-profile")
                if args.contains("--auth-preview") || (!isFixture && !authChoiceMade && auth.email == nil) { showAuth = true }
                #else
                if !authChoiceMade && auth.email == nil { showAuth = true }
                #endif
            }
            .onOpenURL { url in
                Task {
                    if await auth.completeEmailLink(url) {
                        authChoiceMade = true; showAuth = false
                    }
                }
            }
            .alert("We couldn’t continue", isPresented: Binding(get: { model.commandError != nil }, set: { _ in })) {
                Button("Return home") { model.returnHome() }
            } message: { Text(model.commandError ?? "Please try again.") }
            .confirmationDialog("Restart \(AppModel.displayMonth(restartMonth ?? ""))?", isPresented: Binding(
                get: { restartMonth != nil }, set: { if !$0 { restartMonth = nil } }), titleVisibility: .visible) {
                Button("Restart month", role: .destructive) {
                    if let month = restartMonth { model.restartEarlierMonth(month) }; restartMonth = nil
                }
                Button("Cancel", role: .cancel) { restartMonth = nil }
            } message: { Text("Earlier months stay. Choices from this month onward will be replaced.") }
            .alert("Switch game engine?", isPresented: $showBrainSwitch) {
                Button("Switch engine") { switchBrain(model.usesTeammateEngine ? "scripted" : "teammate") }
                Button("Cancel", role: .cancel) { }
            } message: { Text("Each engine keeps its own saved season and history on this iPhone. You can switch back here at any time.") }
            .sheet(isPresented: $showAuth) {
                AuthScreen(auth: auth) { auth.resetCode(); authChoiceMade = true; showAuth = false }
            }
            .sheet(isPresented: $showNotices) {
                NavigationStack {
                    ScrollView {
                        Text((Bundle.main.url(forResource: "ThirdPartyNotices", withExtension: "txt").flatMap { try? String(contentsOf: $0, encoding: .utf8) }) ?? "Notices are unavailable.")
                            .font(.footnote).textSelection(.enabled).frame(maxWidth: .infinity, alignment: .leading).padding()
                    }.navigationTitle("Open-source notices").navigationBarTitleDisplayMode(.inline)
                        .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { showNotices = false } } }
                }
            }
            .sheet(isPresented: $showSituations) {
                NavigationStack {
                    List {
                        Text(model.usesTeammateEngine ? "Each situation starts a new simulated season." : "Every situation currently plays the same scripted season and outcomes.").font(.subheadline)
                        ForEach(model.situationCategories, id: \.id) { category in
                            Section(category.label) {
                                ForEach(model.situations.filter { $0.challenge == category.id }, id: \.id) { situation in
                                    Button {
                                        if model.campaign != nil && situation.id != model.campaign?.setup.situationId {
                                            pendingSituationID = situation.id
                                        } else {
                                            model.selectedSituationID = situation.id; showSituations = false
                                        }
                                    } label: {
                                        HStack {
                                            VStack(alignment: .leading, spacing: 4) {
                                                Text(situation.title)
                                                if model.usesTeammateEngine, let objective = situation.objectiveTitle { Text(objective).font(.caption).foregroundStyle(RushHourTheme.muted) }
                                            }
                                            Spacer(); if model.selectedSituationID == situation.id { Image(systemName: "checkmark") }
                                        }
                                    }.accessibilityIdentifier("situation-\(situation.id)")
                                }
                            }
                        }
                    }.scrollContentBackground(.hidden).background(RushHourTheme.cream)
                        .tint(RushHourTheme.tomato)
                        .navigationTitle("Choose a situation").navigationBarTitleDisplayMode(.inline)
                        .disabled(!model.canEdit)
                        .alert("Start a new season?", isPresented: Binding(
                            get: { pendingSituationID != nil }, set: { if !$0 { pendingSituationID = nil } })) {
                            Button("Start new season", role: .destructive) {
                                if let id = pendingSituationID { model.changeSituation(id) }
                                pendingSituationID = nil; showSituations = false
                            }
                            Button("Cancel", role: .cancel) { pendingSituationID = nil }
                        } message: {
                            Text("Your current season and its unfinished choices will be replaced. Completed seasons stay in History.")
                        }
                        .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { showSituations = false } } }
                }
            }
            .sheet(item: $selectedHistory) { entry in historyDetail(entry) }
            .sheet(isPresented: $showPreviousMonthReviews) {
                NavigationStack {
                    monthlyReviewHistory
                        .navigationTitle("Monthly results")
                        .navigationBarTitleDisplayMode(.inline)
                        .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { showPreviousMonthReviews = false } } }
                }
            }
            .sheet(isPresented: $showDesignPreview) {
                NavigationStack {
                    RestaurantPreview().toolbar {
                        ToolbarItem(placement: .confirmationAction) { Button("Done") { showDesignPreview = false } }
                    }
                }
            }
    }

    private var settingsButton: some View {
        Button { model.open(.settings) } label: {
            Image(systemName: "gearshape").frame(width: 48, height: 48).contentShape(Rectangle())
        }.buttonStyle(.plain).accessibilityLabel("Settings")
    }

    @ViewBuilder private var home: some View {
        switch model.loadState {
        case .loading:
            ScreenLayout(eyebrow: "Little Table", title: "Setting the table…") {
                ProgressView("Getting your restaurant ready").frame(maxWidth: .infinity, minHeight: 160)
                    .accessibilityIdentifier("content-loading")
            }
        case .failed:
            ScreenLayout(eyebrow: "A small pause", title: "We couldn’t get things ready.",
                subtitle: "Your restaurant didn’t load. Give it another try.", action: "Try again",
                perform: { Task { await model.load(retry: true) } }) {
                    Text("You can still open History and Settings.").font(.subheadline)
                }
        case .empty:
            ScreenLayout(eyebrow: "Coming soon", title: "The tables are waiting.",
                subtitle: "There isn’t a restaurant available yet.", action: "Check again",
                perform: { Task { await model.load(retry: true) } }) {
                    StoryCard { Text("Come back when a restaurant is ready to welcome you.") }
                }
        case .ready:
            ScreenLayout(eyebrow: "One restaurant. Your story.", title: "A little place. A big first season.",
                subtitle: "Good food, a busy room, and a few decisions that make all the difference.",
                action: model.campaign == nil ? "Start season" : "Continue season", perform: model.startPreview) {
                    RestaurantCard(movement: model.restaurantMovement)
                    if model.campaign == nil {
                        StoryCard {
                            Text("Choose your situation").font(.headline)
                            Button { showSituations = true } label: {
                                HStack { Text(model.situationTitle); Spacer(); Text("Change") }
                                    .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading)
                            }.accessibilityIdentifier("situation-picker")
                            Text(model.usesTeammateEngine ? "Your selected situation starts a simulated season." : "For now, every situation plays the same scripted season and outcomes.").font(.caption)
                        }
                    }
                    VisualInfoCard(title: "Your season", symbol: "calendar", details: ["Guide one small team from October to January. Your planning and decisions shape the season."], identifier: "season-start") {
                        HStack {
                            MetricTile(title: "Months", value: "4", symbol: "calendar")
                            MetricTile(title: "Restaurant", value: "1", symbol: "storefront")
                        }
                        Text("October  →  November  →  December  →  January").font(.caption.weight(.semibold)).foregroundStyle(RushHourTheme.muted)
                    }
                    previewNote
                }
        }
    }

    @ViewBuilder private func destination(_ route: AppRoute) -> some View {
        switch route {
        case .history: history
        case .settings: settings
        default:
            if let data = model.preview {
                campaignScreen(route, data: data)
            } else {
                ScreenLayout(eyebrow: "Little Table", title: "Let’s head back.",
                    subtitle: "Your restaurant isn’t ready yet.", action: "Return home", perform: model.returnHome) { EmptyView() }
            }
        }
    }

    @ViewBuilder private func campaignScreen(_ route: AppRoute, data: CampaignPreviewData) -> some View {
        let month = model.monthName
        switch route {
        case .scenario:
            ScreenLayout(eyebrow: "\(month) · Your restaurant", title: model.usesTeammateEngine ? model.situationTitle : (model.chapter?.title ?? "Little Table"),
                subtitle: model.usesTeammateEngine ? model.situations.first(where: { $0.id == model.campaign?.setup.situationId })?.summary : model.chapter?.introduction, action: "See the forecast", perform: { model.open(.forecast) }) {
                    if let brief = model.briefing {
                        VisualInfoCard(title: "Situation focus", symbol: "sparkles", details: [brief.body, brief.startingCondition, "Watch: " + brief.watch.joined(separator: ", "), brief.goal], identifier: "situation") {
                            Text(brief.mission).font(.headline)
                            if let state = model.campaign {
                                HStack {
                                    MetricTile(title: "Available cash", value: money(state.metrics.cash), symbol: "banknote")
                                    MetricTile(title: "Guest rating", value: String(format: "%.1f / 5", state.metrics.reviews), symbol: "star")
                                }
                            }
                        }.accessibilityIdentifier("scenario-briefing")
                    } else {
                        StoryCard { Text(model.situationTitle).font(.headline); Text("One small team. A season of choices.").font(.headline); Text(model.usesTeammateEngine ? "Your plan and decisions shape the season." : "Your plan and your response to Sam shape this month.") }
                    }
                    missionTracker
                    previewNote
                }
        case .forecast:
            ScreenLayout(eyebrow: "\(month) · Look ahead", title: model.forecast?.knownEvents.first ?? "Look ahead",
                action: "Make a plan", perform: { model.open(.planning) }) {
                    if let forecast = model.forecast {
                        GroupedInfoCard(title: "Monthly forecast", items: [
                            InfoGroupItem(id: "forecast-watch", title: "Items to watch", value: "\(forecast.risks.count)", symbol: "eye", details: forecast.risks.isEmpty ? ["No specific risks flagged in this forecast."] : forecast.risks, tone: forecast.risks.isEmpty ? .good : .caution),
                            InfoGroupItem(id: "forecast-events", title: "Known events", value: "\(forecast.knownEvents.count)", symbol: "sparkles", details: forecast.knownEvents.isEmpty ? ["No known events this month."] : forecast.knownEvents),
                            InfoGroupItem(id: "forecast-due", title: "Due this month", value: "\(forecast.commitmentsDue.count)", symbol: "calendar.badge.clock", details: forecast.commitmentsDue.isEmpty ? ["Nothing is currently due this month."] : forecast.commitmentsDue.map { "\($0.title): due in \($0.dueMonth.uppercased()) week \($0.dueWeek)." }, tone: forecast.commitmentsDue.isEmpty ? .good : .caution),
                            InfoGroupItem(id: "forecast-capacity", title: "Demand / capacity", value: "\(forecast.expectedLoadPct)%", symbol: "gauge.with.dots.needle.67percent", details: ["Expected demand compared with baseline kitchen capacity, adjusted for the situation and active training. This month's staffing choice is not included yet.", "At 100%, demand matches estimated capacity. Above 100%, queues or missed orders are possible.", "Earlier months carry forward cash, stock, popularity, rating, fatigue, training, agreements and commitments."], tone: forecast.expectedLoadPct > 100 ? .risk : forecast.expectedLoadPct > 85 ? .caution : .good)
                        ]) { EmptyView() }
                    } else {
                        StoryCard { Text("Forecast details are unavailable. You can still make a plan.").accessibilityIdentifier("forecast-unavailable") }
                    }
                    missionTracker
                }
        case .planning:
            ScreenLayout(eyebrow: "\(month) · Before service", title: "Give your team a plan.",
                action: "Open for service", actionEnabled: model.canSubmitPlan, perform: { model.open(.service) }) {
                    if model.usesTeammateEngine {
                        missionTracker
                        monthlyPlanEditor
                    } else {
                        ForEach(model.plans, id: \.id) { plan in
                            OptionCard(title: plan.title, detail: plan.detail, selected: model.selectedPlanID == plan.id) { model.selectPlan(plan.id) }
                                .accessibilityIdentifier("plan-\(plan.id)")
                        }
                        Text("You can change your plan before confirming a reply to Sam.").font(.caption)
                    }
                }
        case .service:
            ScreenLayout(eyebrow: "\(month) · Service", title: "The team is on the floor.",
                action: model.usesTeammateEngine ? "Continue service" : "Hear Sam’s request", perform: { model.open(.decision) }) {
                    RestaurantCard(movement: model.restaurantMovement, serving: true)
                    StoryCard {
                        RushHourEyebrow(text: "Your focus")
                        if model.usesTeammateEngine, let plan = model.draftPlan {
                            Text("Staffing level \(plan.staffingHours) of 5").font(.headline)
                            Text("\(stockLabel(plan.purchasing)) inventory · \(promotionLabel(plan.promotion))")
                        } else {
                            Text(model.selectedPlan?.title ?? "").font(.headline); Text(model.selectedPlan?.detail ?? "")
                        }
                    }
                }
        case .decision:
            ScreenLayout(eyebrow: "\(month) · Team decision", title: model.usesTeammateEngine ? (model.campaign?.pendingDecision?.title ?? "A decision") : "Your team needs you.",
                action: "Confirm reply", actionEnabled: model.selectedChoice != nil, perform: { model.open(.feedback) }) {
                    RestaurantCard(movement: model.restaurantMovement, paused: true, speaker: !model.usesTeammateEngine)
                    DialogueCard(text: model.campaign?.pendingDecision?.body ?? "", movement: model.restaurantMovement)
                    if model.usesTeammateEngine, let card = model.campaign?.pendingDecision, !card.whyNow.isEmpty {
                        VisualInfoCard(title: "Why this matters", symbol: "exclamationmark.triangle.fill", details: [card.whyNow, "Choice effects are immediate and known to the engine, but later demand, events and future decisions still create uncertainty."], identifier: "decision-context") {
                            StatusChip(label: decisionUrgencyLabel(card.urgency), tone: decisionUrgencyTone(card.urgency))
                            Text(decisionUrgencySummary(card.urgency)).font(.subheadline)
                        }
                            .accessibilityIdentifier("decision-context")
                    }
                    ForEach(model.campaign?.pendingDecision?.choices ?? [], id: \.id) { choice in
                        ChoiceOptionCard(choice: choice, selected: model.selectedChoiceID == choice.id,
                            preview: { model.choicePreview(for: choice.id) }) { model.selectChoice(choice.id) }
                    }
                    Text("Tap the info button beside an option to see its details and immediate effects.").font(.caption)
                    Text(model.usesTeammateEngine ? "Service is paused while you decide." : "Service is paused. Confirming commits your reply for this month.").font(.caption)
                }
        case .feedback:
            ScreenLayout(eyebrow: model.usesTeammateEngine ? "\(month) · Decision" : "\(month) · Sam’s response", title: model.usesTeammateEngine ? "Your decision" : "A moment with your team.",
                action: model.usesTeammateEngine ? "Continue service" : "Review the month", perform: { model.open(.review) }) {
                    RestaurantCard(movement: model.restaurantMovement, paused: true, speaker: !model.usesTeammateEngine)
                    Text(model.campaign?.decisionHistory.last?.choiceLabel ?? "").font(.headline)
                    DialogueCard(text: "“\(model.campaign?.decisionHistory.last?.resultSummary ?? "")”", movement: model.restaurantMovement, identifier: "choice-response")
                    missionTracker
                }
        case .review:
            ScreenLayout(eyebrow: "\(month) · Monthly review", title: "One month. A little wiser.",
                action: model.campaign?.phase == "complete" || (model.usesTeammateEngine && model.campaign?.month == "jan") ? "See season results" : "Continue to next month",
                perform: { model.open(model.campaign?.phase == "complete" || (model.usesTeammateEngine && model.campaign?.month == "jan") ? .results : .scenario) }) {
                    missionTracker
                    if let review = model.campaign?.monthReviews.last {
                        let prior = model.campaign?.monthReviews.dropLast().last
                        VisualInfoCard(title: "Month at a glance", symbol: "chart.bar.fill", details: review.explanations.map(\.summary) + ["Cash is money available at the end of the month; profit compares revenue and recognized costs.", "Season-average wait includes every completed operating day. A staffing change can improve this month while the season average moves slowly."], identifier: "monthly-review") {
                            HStack {
                                MetricTile(title: "Cash", value: money(review.cashEnd), symbol: "banknote", identifier: "review-cash", tone: review.cashEnd < 0 ? .risk : .good)
                                MetricTile(title: "Month profit", value: money(review.profit), symbol: "chart.line.uptrend.xyaxis", tone: review.profit < 0 ? .risk : review.profit == 0 ? .caution : .good)
                            }
                            HStack(spacing: 12) {
                                changeChip(title: "Cash", current: Double(review.cashEnd), prior: prior.map { Double($0.cashEnd) }, currency: true)
                                changeChip(title: "Profit", current: Double(review.profit), prior: prior.map { Double($0.profit) }, currency: true)
                                changeChip(title: "Rating", current: review.reviewsEnd, prior: prior?.reviewsEnd, currency: false)
                            }
                            MetricBar(title: "Guest rating", value: String(format: "%.1f / 5", review.reviewsEnd), fraction: review.reviewsEnd / 5, tone: review.reviewsEnd >= review.reviewsStart ? .good : .risk)
                        }
                        if (model.campaign?.monthReviews.count ?? 0) > 1 { Button("View previous month results") { showPreviousMonthReviews = true }.frame(minHeight: 44) }
                    }
                }
        case .results:
            if let result = model.seasonResult {
                ScreenLayout(eyebrow: "October → January · Season complete", title: model.seasonAssessment?.headline ?? result.goalOutcome.headline,
                    action: "Start a new season", perform: model.newSeason) {
                        if let report = model.seasonAssessment {
                            VisualInfoCard(title: "Mission result", symbol: "flag.checkered", details: [report.summary, "Older completed seasons keep their original results in History. Mission assessments here use the current game version."] + (report.mission.targetNote.map { [$0] } ?? []), identifier: "mission-result") {
                                Text(report.missionLabel).font(.headline).accessibilityIdentifier("mission-result")
                                ForEach(report.mission.criteria, id: \.id) { item in
                                    HStack(alignment: .top, spacing: 10) {
                                        Image(systemName: item.met == true ? "checkmark.circle.fill" : item.met == false ? "xmark.circle.fill" : "circle.dashed")
                                            .foregroundStyle(item.met == true ? RushHourTheme.sage : RushHourTheme.tomato)
                                            .accessibilityLabel(item.met == true ? "Met" : item.met == false ? "Not met" : "Not yet measured")
                                        Text(item.display).font(.subheadline)
                                    }
                                    InfoTip(title: "this target", detail: item.meaning + " " + item.action, identifier: "mission-\(item.id)")
                                }
                            }
                            if let score = report.score {
                                VisualInfoCard(title: "Your score", symbol: "chart.bar.xaxis", details: ["Each bar shows points earned out of the available points. Displayed points are rounded; the total uses unrounded values."] + (score.cashCrisisCap ? [String(format: "The cash-crisis cap reduced the score by %.1f points.", score.capDeduction)] : []), identifier: "score") {
                                    HStack(alignment: .firstTextBaseline, spacing: 5) {
                                        Text("\(score.displayScore)").font(.system(size: 44, weight: .bold, design: .rounded))
                                        Text("/ 100").font(.headline).foregroundStyle(RushHourTheme.muted)
                                    }
                                    ForEach(score.parts, id: \.id) { part in
                                        MetricBar(title: part.label, value: String(format: "%.1f / %.0f", part.points, part.maximumPoints), fraction: part.maximumPoints > 0 ? part.points / part.maximumPoints : 0)
                                    }
                                    if score.cashCrisisCap { Text(String(format: "Cash-crisis cap: −%.1f points", score.capDeduction)).font(.caption.weight(.semibold)).foregroundStyle(RushHourTheme.tomato) }
                                }.accessibilityIdentifier("score-breakdown")
                            }
                            if let profile = report.managementProfile {
                                VisualInfoCard(title: "Your planning style", symbol: "list.clipboard", details: profile.evidence + (profile.note.map { [$0] } ?? []) + (report.learningObjective.map { [$0] } ?? []), identifier: "management-profile") {
                                    Text(profile.label).font(.headline)
                                }
                            }
                            VStack(spacing: 12) {
                                VisualInfoCard(title: "Strengths", symbol: "hand.thumbsup.fill", details: report.strengths, identifier: "strengths") {
                                    MetricTile(title: "Good results", value: "\(report.strengths.count)", symbol: "hand.thumbsup", tone: .good)
                                }
                                VisualInfoCard(title: "Areas to watch", symbol: "eye.fill", details: report.risks, identifier: "risks") {
                                    MetricTile(title: "Needs attention", value: "\(report.risks.count)", symbol: "eye", tone: report.risks.isEmpty ? .good : .caution)
                                }
                            }
                            VisualInfoCard(title: "Lessons", symbol: "lightbulb.fill", details: report.lessons.flatMap { [$0.observation, $0.implication, "Next season: " + $0.nextSeason] }, identifier: "lessons") {
                                MetricTile(title: "Next actions", value: "\(report.lessons.count)", symbol: "lightbulb", tone: .neutral)
                            }
                        } else {
                            VisualInfoCard(title: "Mission result", symbol: "flag.checkered", details: result.goalOutcome.details, identifier: "mission-result") {
                                Text(result.goalOutcome.headline).font(.headline)
                                MetricBar(title: "Overall score", value: String(format: "%.0f / 100", result.score.total), fraction: result.score.total / 100)
                            }
                        }
                        VisualInfoCard(title: "Season finances", symbol: "banknote", details: [model.seasonAssessment?.financial.cashVsProfit ?? "Cash is the money available; season profit compares revenue and recognized costs."], identifier: "finances") {
                            HStack {
                                MetricTile(title: "Final cash", value: money(result.final.cash), symbol: "banknote", identifier: "final-cash")
                                MetricTile(title: "Season profit", value: money(result.final.profitSeason), symbol: "chart.line.uptrend.xyaxis")
                            }
                        }
                        VisualInfoCard(title: "Monthly profit", symbol: "chart.bar.fill", details: ["Each bar compares the size of that month's profit or loss with the largest absolute monthly result. Red indicates a loss. Cash is shown separately because it is different from profit."] + result.monthlyProfit.map { "\($0.month.uppercased()): profit \(money($0.profit)); cash \(money($0.cashEnd))." }, identifier: "monthly-profit") {
                            let largest = max(1, result.monthlyProfit.map { abs(Double($0.profit)) }.max() ?? 1)
                            ForEach(result.monthlyProfit, id: \.month) { item in
                                MetricBar(title: item.month.uppercased(), value: money(item.profit), fraction: abs(Double(item.profit)) / largest, negative: item.profit < 0)
                            }
                        }
                        Button("Choose another situation", action: model.chooseAnotherSituation).frame(minHeight: 44)
                        Button("Back to the restaurant", action: model.returnHome).frame(minHeight: 44)
                        previewNote
                    }
            }
        case .history, .settings: EmptyView()
        }
    }

    @ViewBuilder private var missionTracker: some View {
        if let mission = model.missionProgress {
            GroupedInfoCard(title: "Your mission", items: mission.criteria.map { item in
                InfoGroupItem(id: "mission-\(item.id)", title: item.display, value: "", symbol: item.met == true ? "checkmark.circle" : "circle", details: [item.meaning, item.action], tone: item.met == true ? .good : item.met == false ? .risk : .neutral)
            }, grid: false, overview: [mission.summary] + (mission.targetNote.map { [$0] } ?? []), inlineDetails: true) {
                Text(mission.title).font(.headline)
                MetricBar(title: "Season progress", value: "\(mission.daysCompleted) / \(mission.totalDays) days", fraction: mission.totalDays > 0 ? Double(mission.daysCompleted) / Double(mission.totalDays) : 0)
                Text(mission.summary).font(.caption).foregroundStyle(RushHourTheme.muted)
            }.accessibilityElement(children: .contain).accessibilityIdentifier("mission-tracker")
        }
    }

    private func money(_ value: Int) -> String {
        value < 0 ? "−$\(value.magnitude.formatted())" : "$\(value.formatted())"
    }

    private func decisionUrgencyTone(_ urgency: String) -> MetricTone {
        switch urgency.lowercased() {
        case "high", "urgent", "critical": .risk
        case "medium", "soon": .caution
        default: .good
        }
    }

    private func decisionUrgencyLabel(_ urgency: String) -> String {
        switch decisionUrgencyTone(urgency) {
        case .risk: "High impact"
        case .caution: "Watch closely"
        case .good: "Room to plan"
        case .neutral: "Information"
        }
    }

    private func decisionUrgencySummary(_ urgency: String) -> String {
        switch decisionUrgencyTone(urgency) {
        case .risk: "This could quickly affect cash, service, stock or customer experience."
        case .caution: "This is worth addressing, but you still have a trade-off to weigh."
        case .good, .neutral: "Use the option details to compare the immediate trade-offs."
        }
    }

    @ViewBuilder private func changeChip(title: String, current: Double, prior: Double?, currency: Bool) -> some View {
        let change = prior.map { current - $0 }
        let tone: MetricTone = change == nil ? .neutral : change! > 0 ? .good : change! < 0 ? .risk : .caution
        let value = change.map { delta in
            guard let prior, prior != 0 else { return currency ? money(Int(delta.rounded())) : String(format: "%+.1f", delta) }
            let percentage = (delta / abs(prior)) * 100
            let amount = currency ? money(Int(delta.rounded())) : String(format: "%+.1f", delta)
            return "\(amount) (\(String(format: "%+.0f%%", percentage)))"
        } ?? "First month"
        VStack(alignment: .leading, spacing: 3) {
            Text(title).font(.caption).foregroundStyle(RushHourTheme.muted)
            Label(value, systemImage: change == nil ? "minus" : change! > 0 ? "arrow.up.right" : change! < 0 ? "arrow.down.right" : "arrow.right")
                .font(.caption.weight(.semibold)).foregroundStyle(tone.color)
        }.frame(maxWidth: .infinity, alignment: .leading)
    }

    private func reviewDetails(_ review: MonthReview, metric: String, fallback: String) -> [String] {
        let matches = review.explanations.filter { $0.metric == metric }
        guard !matches.isEmpty else { return [fallback] }
        return matches.flatMap { explanation in
            [explanation.summary] + explanation.causes.map { cause in
                guard let amount = cause.amount else { return cause.label }
                return "\(cause.label): \(money(amount))"
            }
        }
    }

    private func additionalReviewItems(_ review: MonthReview) -> [InfoGroupItem] {
        review.explanations.filter { !["cash", "profit", "reviews", "popularity"].contains($0.metric) }.map { explanation in
            // Older saves contain these values only in the engine's saved explanation text.
            let pattern = #"changed from [0-9.]+ to ([0-9.]+)"#
            let regex = try? NSRegularExpression(pattern: pattern)
            let text = explanation.summary as NSString
            let match = regex?.firstMatch(in: explanation.summary, range: NSRange(location: 0, length: text.length))
            let value = match.map { text.substring(with: $0.range(at: 1)) }
            let title = explanation.metric == "wait" ? "Season-average wait" : explanation.metric == "waste" ? "Cumulative waste" : explanation.metric.capitalized
            let unit = explanation.metric == "wait" ? " min" : explanation.metric == "waste" ? "%" : ""
            return InfoGroupItem(id: "history-explanation-\(explanation.id)", title: title, value: value.map { $0 + unit } ?? "See details", symbol: explanation.metric == "wait" ? "clock" : "chart.bar", details: [explanation.summary] + explanation.causes.map(\.label))
        }
    }

    private var monthlyReviewHistory: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                let months = ["oct", "nov", "dec", "jan"]
                let reviews = model.campaign?.monthReviews ?? []
                let current = model.campaign?.month
                let selected = selectedReviewMonth ?? current ?? "oct"
                Text("Select a month to explore your progress and completed results.").font(.subheadline).foregroundStyle(RushHourTheme.muted)
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 10) {
                    ForEach(months, id: \.self) { month in
                        let completed = reviews.contains { $0.month == month }
                        Button { selectedReviewMonth = month } label: {
                            VStack(alignment: .leading, spacing: 8) {
                                Text(AppModel.displayMonth(month)).font(.headline)
                                Label(completed && month == current ? "Completed · current" : completed ? "Completed" : month == current ? "Current" : "Pending", systemImage: completed ? "checkmark.circle.fill" : month == current ? "clock.fill" : "lock")
                                    .font(.caption).foregroundStyle(completed ? RushHourTheme.sage : RushHourTheme.muted)
                            }.frame(maxWidth: .infinity, minHeight: 76, alignment: .leading).padding(12)
                                .background(selected == month ? RushHourTheme.cream : RushHourTheme.paper, in: RoundedRectangle(cornerRadius: 16))
                                .overlay(RoundedRectangle(cornerRadius: 16).strokeBorder(selected == month ? RushHourTheme.tomato : RushHourTheme.line, lineWidth: selected == month ? 2 : 1))
                        }.buttonStyle(.plain).accessibilityIdentifier("season-month-\(month)")
                    }
                }
                if let review = reviews.first(where: { $0.month == selected }) {
                    let prior = reviews.prefix { $0.month != review.month }.last
                    Text("\(AppModel.displayMonth(selected)) results").font(.title2.weight(.bold))
                    GroupedInfoCard(title: "Month at a glance", items: [
                        InfoGroupItem(id: "history-cash", title: "Cash", value: money(review.cashEnd), symbol: "banknote", details: ["Started at \(money(review.cashStart)); ended at \(money(review.cashEnd))."] + reviewDetails(review, metric: "cash", fallback: "Cash includes purchases and other payments."), tone: review.cashEnd < 0 ? .risk : .good),
                        InfoGroupItem(id: "history-profit", title: "Profit", value: money(review.profit), symbol: "chart.line.uptrend.xyaxis", details: ["Revenue: \(money(review.revenue)). Profit reflects recognized income and costs."] + reviewDetails(review, metric: "profit", fallback: "Profit can differ from cash movement."), tone: review.profit < 0 ? .risk : .good),
                        InfoGroupItem(id: "history-rating", title: "Guest rating", value: String(format: "%.1f / 5", review.reviewsEnd), symbol: "star", details: [String(format: "Rating started at %.1f and ended at %.1f.", review.reviewsStart, review.reviewsEnd)] + reviewDetails(review, metric: "reviews", fallback: "This is the guest rating at month-end."), tone: review.reviewsEnd >= review.reviewsStart ? .good : .caution),
                        InfoGroupItem(id: "history-popularity", title: "Popularity", value: String(format: "%.1f", review.popularityEnd), symbol: "person.3", details: [String(format: "Popularity changed from %.1f to %.1f.", review.popularityStart, review.popularityEnd)] + reviewDetails(review, metric: "popularity", fallback: "Popularity reflects restaurant awareness.") )
                    ] + additionalReviewItems(review)) { EmptyView() }
                    HStack(spacing: 12) {
                        changeChip(title: "Cash", current: Double(review.cashEnd), prior: prior.map { Double($0.cashEnd) }, currency: true)
                        changeChip(title: "Profit", current: Double(review.profit), prior: prior.map { Double($0.profit) }, currency: true)
                        changeChip(title: "Rating", current: review.reviewsEnd, prior: prior?.reviewsEnd, currency: false)
                    }.padding(.horizontal, 8)
                    let decisions = (model.campaign?.decisionHistory ?? []).filter { $0.month == selected }
                    if !decisions.isEmpty {
                        VisualInfoCard(title: "Decisions", symbol: "person.2", details: decisions.map { "Week \($0.week): \($0.choiceLabel). \($0.resultSummary)" }, identifier: "history-decisions") {
                            MetricTile(title: "Recorded choices", value: "\(decisions.count)", symbol: "checkmark.bubble")
                        }
                    }
                } else {
                    StoryCard { Text(selected == current ? "This month is in progress." : "This month is pending.").font(.headline); Text("Results will appear here after the month is completed.").font(.subheadline).foregroundStyle(RushHourTheme.muted) }
                }
            }.padding(22)
        }.background(RushHourTheme.cream.ignoresSafeArea())
    }

    private func planBinding<T>(_ key: WritableKeyPath<MonthlyPlan, T>, default fallback: T) -> Binding<T> {
        Binding(get: { model.draftPlan?[keyPath: key] ?? fallback }, set: { value in model.updatePlan { $0[keyPath: key] = value } })
    }
    private func stockLabel(_ value: String) -> String {
        switch value { case "lean": "Lean"; case "stock_up": "Extra"; default: "Standard" }
    }
    private func promotionLabel(_ value: String) -> String {
        switch value { case "weekday_deal": "Weekday deal"; case "loyalty_stamp": "Loyalty stamps"; case "local_ads": "Local ads"; default: "No promotion" }
    }
    private var monthlyPlanEditor: some View {
        VStack(alignment: .leading, spacing: 18) {
            if let plan = model.draftPlan {
                StoryCard {
                    Text("Staffing and training").font(.headline)
                    Stepper(value: planBinding(\.staffingHours, default: 3), in: 1...5) {
                        Text("Staffing level: \(plan.staffingHours) of 5").font(.subheadline.weight(.semibold))
                    }.accessibilityIdentifier("plan-staffing")
                    InfoTip(title: "staffing", detail: "Higher levels can serve more meals but increase weekly wages. Busy-day demand can still exceed capacity.")
                    Toggle("Train the team", isOn: planBinding(\.training, default: false)).accessibilityIdentifier("plan-training")
                    InfoTip(title: "training", detail: "Training costs $300 upfront. Its capacity and quality benefits begin after the training month.")
                }
                StoryCard {
                    Text("Inventory and suppliers").font(.headline)
                    Picker("Inventory", selection: planBinding(\.purchasing, default: "standard")) {
                        Text("Lean").tag("lean"); Text("Standard").tag("standard"); Text("Extra").tag("stock_up")
                    }.pickerStyle(.segmented).accessibilityIdentifier("plan-inventory")
                    InfoTip(title: "inventory", detail: plan.purchasing == "lean" ? "Lean targets 85% of base weekly demand: less cash tied up, but more shortage risk." : plan.purchasing == "stock_up" ? "Extra targets 135% of base weekly demand: a larger buffer, but more cash tied up and greater spoilage risk." : "Standard targets 105% of base weekly demand: a small buffer, but a rush can still exhaust stock.")
                    Toggle("Arrange backup supplier", isOn: planBinding(\.backupSupplier, default: false)).accessibilityIdentifier("plan-backup")
                    InfoTip(title: "backup supplier", detail: "Backup reduces delivery-delay risk. It costs $250 per month and increases ingredient unit cost by 4%; once arranged, it stays active.")
                }
                DisclosureGroup("More options: pricing, promotion and reserve", isExpanded: $showAdvancedPlan) {
                    VStack(alignment: .leading, spacing: 16) {
                        Stepper(value: planBinding(\.priceAdjustPct, default: 0), in: -10...15) {
                            Text("Menu price change: \(plan.priceAdjustPct)%")
                        }.accessibilityIdentifier("plan-price")
                        InfoTip(title: "pricing", detail: "Higher prices earn more per sale but may reduce demand and reviews. Lower prices earn less per meal.")
                        Picker("Promotion", selection: planBinding(\.promotion, default: "none")) {
                            Text("None").tag("none"); Text("Weekday deal").tag("weekday_deal"); Text("Loyalty stamps").tag("loyalty_stamp"); Text("Local ads").tag("local_ads")
                        }.accessibilityIdentifier("plan-promotion")
                        InfoTip(title: "promotion", detail: plan.promotion == "weekday_deal" ? "A weekday deal can attract demand but discounts weekday orders by 10%." : plan.promotion == "loyalty_stamp" ? "Loyalty stamps can build demand gradually; make sure stock and staff can keep up." : plan.promotion == "local_ads" ? "Local ads can increase awareness and demand; make sure stock and staff can keep up." : "No paid promotion is selected.")
                        if plan.promotion != "none" {
                            Stepper(value: planBinding(\.promotionBudget, default: 0), in: 0...2000, step: 100) { Text("Promotion budget: $\(plan.promotionBudget)") }.accessibilityIdentifier("plan-promotion-budget")
                            InfoTip(title: "promotion budget", detail: "This budget is spent upfront. Modeled demand lift reaches its maximum at $1,000; more spend does not increase it.")
                        }
                        Stepper(value: planBinding(\.cashReserve, default: 0), in: 0...max(0, model.campaign?.metrics.cash ?? 0), step: 100) { Text("Cash reserve: $\(plan.cashReserve)") }.accessibilityIdentifier("plan-reserve")
                        InfoTip(title: "cash reserve", detail: "The reserve limits discretionary purchases. It is not a fee and does not prevent mandatory rent or wages.")
                    }.padding(.top, 12)
                }.padding(20).background(RushHourTheme.paper, in: RoundedRectangle(cornerRadius: 22))
                switch model.planPreview {
                case .success(let preview):
                    GroupedInfoCard(title: "Plan preview", items: [
                        InfoGroupItem(id: "plan-upfront", title: "Upfront cost", value: money(preview.upfrontCost), symbol: "cart", details: ["Money spent immediately for stock, training, promotion and setup.", "Lower spending preserves cash but can reduce stock coverage or capacity."], tone: preview.upfrontCost > preview.cashAfterUpfront / 2 ? .caution : .neutral),
                        InfoGroupItem(id: "plan-cash", title: "Cash afterward", value: money(preview.cashAfterUpfront), symbol: "banknote", details: ["Cash after setup, before sales, rent and wages.", "A reserve protects discretionary purchases; it does not prevent rent or payroll."], tone: preview.cashAfterUpfront < 0 ? .risk : preview.cashAfterUpfront < preview.monthlyRent ? .caution : .good),
                        InfoGroupItem(id: "plan-wages", title: "Monthly wages", value: money(preview.estimatedMonthlyWages), symbol: "person.2", details: ["Estimated team wages. More staffing raises capacity and wage costs.", "Training costs now and begins helping in a later month."]),
                        InfoGroupItem(id: "plan-delivery", title: "Delivery risk", value: "\(preview.deliveryDelayRiskPct)%", symbol: "shippingbox", details: ["Chance of a modeled delivery delay. Backup supply or extra stock can reduce its impact at a cost.", "A delay is not guaranteed."], tone: preview.deliveryDelayRiskPct >= 15 ? .risk : preview.deliveryDelayRiskPct >= 8 ? .caution : .good)
                    ]) { EmptyView() }
                    VisualInfoCard(title: "Weekly demand and stock", symbol: "chart.line.uptrend.xyaxis", details: ["Available after reserve: \(money(preview.spendableCashAfterUpfront)).", "Monthly rent: \(money(preview.monthlyRent)); other fixed costs: \(money(preview.otherFixedCosts)).", String(format: "Menu price: $%.2f; delivery delay risk: %d%%.", preview.menuPrice, preview.deliveryDelayRiskPct), "First-week stock target: \(preview.firstWeekStock.targetMeals) meals; affordable purchase: \(preview.firstWeekStock.affordablePurchaseMeals) meals, estimated \(money(preview.firstWeekStock.estimatedPurchaseCost))."] + preview.weeks.map { "Week \($0.week): expected \($0.expectedMeals) meals (range \($0.lowerDemand)–\($0.upperDemand)); capacity \($0.capacityMeals). Peak: \($0.peakDay), \($0.peakLoadPct)% of capacity." } + (preview.missionImplications ?? []) + preview.warnings + [preview.assumptions], identifier: "plan-detail") {
                        if let fees = preview.estimatedAgreementFees, fees > 0 {
                            Label("Estimated agreement fees: \(money(fees))", systemImage: "doc.text").font(.subheadline.weight(.semibold))
                        }
                        if !preview.warnings.isEmpty {
                            ForEach(Array(preview.warnings.enumerated()), id: \.offset) { _, warning in
                                Label(warning, systemImage: "exclamationmark.triangle.fill").font(.caption.weight(.semibold)).foregroundStyle(RushHourTheme.tomato)
                            }
                        }
                    }
                case .failure(let error):
                    StoryCard { Text(error.message).foregroundStyle(RushHourTheme.tomato); Text("Adjust your reserve, training, supplier or promotion budget, then review the preview again.").font(.caption) }
                case nil:
                    StoryCard { Text("The preview is unavailable. Try reopening this screen.").font(.subheadline) }
                }
            }
        }
    }

    private var history: some View {
        ScreenLayout(eyebrow: "Your past seasons", title: model.history.isEmpty ? "Your story starts here." : "A little history.",
            subtitle: "Completed seasons stay here when you start another.",
            action: "Back to the restaurant", perform: model.returnHome) {
                if model.history.isEmpty {
                    StoryCard { Text("No saved seasons yet").font(.headline).accessibilityIdentifier("history-empty"); Text("Finish January to save your first season here.") }
                } else {
                    Text(model.history.count == 1 ? "1 completed season" : "\(model.history.count) completed seasons").font(.subheadline).accessibilityIdentifier("history-count")
                    ForEach(Array(model.history.enumerated()).reversed(), id: \.element.id) { index, entry in
                        Button { selectedHistory = entry } label: {
                            StoryCard {
                                Text("Season \(index + 1)").font(.headline)
                                Text(entry.result.goalOutcome.headline).font(.title3)
                                Text("Final cash: $\(entry.result.final.cash) · Profit: $\(entry.result.final.profitSeason)")
                                Text("View season").font(.subheadline.weight(.semibold))
                            }
                        }.buttonStyle(.plain).accessibilityIdentifier("history-season-\(entry.id)")
                    }
                }
                if !model.savingEnabled { Text("Playing without saving. New history will be lost when you close the app.").font(.caption) }
            }
    }
    private func historyDetail(_ entry: ArchivedSeason) -> some View {
        NavigationStack {
            ScreenLayout(eyebrow: "Saved season", title: entry.result.goalOutcome.headline) {
                VisualInfoCard(title: "Season at a glance", symbol: "chart.bar.fill", details: entry.result.goalOutcome.details, identifier: "history-result") {
                    HStack {
                        MetricTile(title: "Final cash", value: money(entry.result.final.cash), symbol: "banknote", identifier: "history-final-cash")
                        MetricTile(title: "Season profit", value: money(entry.result.final.profitSeason), symbol: "chart.line.uptrend.xyaxis")
                    }
                    MetricBar(title: "Score", value: String(format: "%.0f / 100", entry.result.score.total), fraction: entry.result.score.total / 100)
                }
                ForEach(model.historyChoices(entry), id: \.eventId) { choice in
                    StoryCard { RushHourEyebrow(text: choice.month); Text(choice.choiceLabel).font(.headline); Text(choice.resultSummary) }
                }
            }.navigationTitle("Season history").navigationBarTitleDisplayMode(.inline)
                .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { selectedHistory = nil } } }
        }
    }

    private var settings: some View {
        ScreenLayout(eyebrow: "Make yourself at home", title: "A few small comforts.") {
            if model.preview != nil {
                StoryCard {
                    Text("Your situation").font(.headline)
                    Text(model.situationTitle).font(.subheadline)
                    Button("Change situation") { showSituations = true }
                        .frame(minHeight: 44).accessibilityIdentifier("settings-change-situation")
                    Text(model.campaign == nil ? "Choose a situation before starting your season." : "Changing situations starts a new season after you confirm.")
                        .font(.caption)
                }
            }
            StoryCard {
                Text("Game engine").font(.headline)
                Text(model.usesTeammateEngine ? "Playing with your teammate’s simulation" : "Playing the original scripted season").font(.subheadline)
                Button(model.usesTeammateEngine ? "Switch to original game" : "Switch to teammate’s game engine") { showBrainSwitch = true }
                    .frame(minHeight: 44).accessibilityIdentifier("switch-game-engine")
                Text("Each engine keeps its own saved season and history on this iPhone.").font(.caption)
            }
            StoryCard {
                Text("Restaurant movement").font(.headline)
                Toggle("Animate the restaurant", isOn: $model.restaurantMovement).accessibilityIdentifier("movement-toggle")
                Text("Your preference saves on this iPhone. Your iPhone’s Reduce Motion setting is always respected.")
                    .font(.caption).foregroundStyle(RushHourTheme.muted)
            }
            if !model.earlierMonths.isEmpty {
                StoryCard {
                    Text("Restart an earlier month").font(.headline)
                    Text("Keep earlier months and choose again from the month you select.").font(.subheadline)
                    ForEach(model.earlierMonths, id: \.self) { month in
                        Button("Restart \(AppModel.displayMonth(month))") { restartMonth = month }
                            .frame(minHeight: 44).accessibilityIdentifier("restart-\(month)")
                    }
                }
            }
            StoryCard {
                Text(auth.email == nil ? "Playing as a guest" : "Signed in").font(.headline)
                if let email = auth.email {
                    Text(email).font(.subheadline)
                    Button("Sign out") { Task { await auth.signOut() } }.frame(minHeight: 44).disabled(auth.busy)
                } else {
                    Button("Connect an account") { showAuth = true }.frame(minHeight: 44)
                }
                Text(model.savingEnabled ? "Progress and completed seasons save on this iPhone. Account sync is not enabled yet." : "Playing without saving. This session will be lost when you close the app.")
                    .font(.subheadline)
                if let error = auth.errorMessage { Text(error).foregroundStyle(RushHourTheme.tomato) }
            }
            StoryCard {
                Text("Made with Kenney art").font(.headline)
                Text("Food Kit, Furniture Kit, and Mini Characters · CC0 1.0. Thank you, Kenney.").font(.subheadline)
                Text("Account sign-in uses the Supabase Swift SDK and its dependencies.").font(.caption)
                Button("Open-source notices") { showNotices = true }.frame(minHeight: 44)
                Text("Apple system typography and controls. RushHour’s room details and interface are original project work.")
                    .font(.caption).foregroundStyle(RushHourTheme.muted)
            }
            #if DEBUG
            Button("Open design preview") { showDesignPreview = true }.frame(minHeight: 44)
            #endif
        }
    }

    private var previewNote: some View {
        Text(model.saveNotice ?? (model.savingEnabled ? "Progress saves on this iPhone after each choice and screen change." : "Playing without saving · progress lasts only while the app is open."))
            .font(.caption).foregroundStyle(RushHourTheme.muted).fixedSize(horizontal: false, vertical: true)
    }
}
