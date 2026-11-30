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
                                ToolbarItem(placement: .topBarTrailing) {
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
                                        HStack { Text(situation.title); Spacer(); if model.selectedSituationID == situation.id { Image(systemName: "checkmark") } }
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
                    StoryCard {
                        RushHourEyebrow(text: "October → January")
                        Text("Make room for your first rush.").font(.headline)
                        Text("Guide one small team from October to January.").font(.subheadline)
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
                        StoryCard {
                            RushHourEyebrow(text: "Situation focus")
                            Text(brief.body).font(.subheadline)
                            Text(brief.mission).font(.headline)
                            Text(brief.startingCondition).font(.subheadline)
                            Text("Watch: " + brief.watch.joined(separator: ", ")).font(.subheadline)
                            Text(brief.goal).font(.subheadline)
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
                    StoryCard {
                        RushHourEyebrow(text: "What to watch")
                        if let forecast = model.forecast {
                            ForEach(Array(forecast.knownEvents.dropFirst().enumerated()), id: \.offset) { _, event in
                                Text(event).accessibilityIdentifier("forecast-event")
                            }
                            if forecast.risks.isEmpty {
                                Text("No specific risks flagged in this forecast.").accessibilityIdentifier("forecast-no-risks")
                            } else {
                                ForEach(Array(forecast.risks.enumerated()), id: \.offset) { _, risk in
                                    Text(risk).accessibilityIdentifier("forecast-risk")
                                }
                            }
                            ForEach(Array(forecast.commitmentsDue.enumerated()), id: \.offset) { _, commitment in
                                Text("Due this month: \(commitment.title)")
                            }
                            Text("Expected demand: \(forecast.expectedLoadPct)% of current capacity.")
                                .accessibilityIdentifier("forecast-capacity")
                        } else {
                            Text("Forecast details are unavailable. You can still make a plan.")
                                .accessibilityIdentifier("forecast-unavailable")
                        }
                    }
                    missionTracker
                    Text(model.usesTeammateEngine ? "Simulated values" : SeasonStory.prototypeLabel).font(.caption)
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
                    if model.usesTeammateEngine, let why = model.campaign?.pendingDecision?.whyNow, !why.isEmpty {
                        StoryCard { RushHourEyebrow(text: "Why this matters"); Text(why).font(.subheadline) }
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
                        StoryCard { ForEach(review.explanations, id: \.id) { Text($0.summary) } }
                        StoryCard {
                            Text(model.usesTeammateEngine ? "Simulated values" : SeasonStory.prototypeLabel).font(.caption)
                            Text("Cash: $\(review.cashEnd)").font(.headline).accessibilityIdentifier("review-cash")
                            Text("Month profit: $\(review.profit)")
                            Text("Guest review: \(review.reviewsEnd, specifier: "%.1f") / 5")
                        }
                    }
                }
        case .results:
            if let result = model.seasonResult {
                ScreenLayout(eyebrow: "October → January · Season complete", title: model.seasonAssessment?.headline ?? result.goalOutcome.headline,
                    action: "Start a new season", perform: model.newSeason) {
                        if let report = model.seasonAssessment {
                            StoryCard {
                                RushHourEyebrow(text: "Business and mission")
                                Text(report.summary).font(.subheadline)
                                Text("Older completed seasons keep their original results in History. Mission assessments here use the current game version.").font(.caption).foregroundStyle(RushHourTheme.muted)
                                Text(report.missionLabel).font(.headline).accessibilityIdentifier("mission-result")
                                ForEach(report.mission.criteria, id: \.id) { item in
                                    Text(item.display).font(.subheadline)
                                    Text(item.meaning).font(.caption).foregroundStyle(RushHourTheme.muted)
                                    if item.met == false { Text("Next time: " + item.action).font(.caption) }
                                }
                                if let note = report.mission.targetNote { Text(note).font(.caption) }
                            }
                            if let score = report.score {
                                StoryCard {
                                    RushHourEyebrow(text: "How your score was calculated")
                                    Text("Overall: \(score.displayScore) / 100").font(.headline)
                                    ForEach(score.parts, id: \.id) { part in
                                        Text("\(part.label): \(part.points, specifier: "%.1f") / \(part.maximumPoints, specifier: "%.0f") points")
                                    }
                                    if score.cashCrisisCap { Text("Cash-crisis cap reduced the score by \(score.capDeduction, specifier: "%.1f") points.") }
                                    Text("Displayed points are rounded; totals use unrounded values.").font(.caption)
                                }.accessibilityIdentifier("score-breakdown")
                            }
                            StoryCard {
                                RushHourEyebrow(text: "What to learn")
                                ForEach(Array(report.strengths.enumerated()), id: \.offset) { _, item in Text(item) }
                                ForEach(Array(report.risks.enumerated()), id: \.offset) { _, item in Text(item) }
                                ForEach(Array(report.lessons.enumerated()), id: \.offset) { _, lesson in
                                    Text(lesson.observation).font(.subheadline.weight(.semibold))
                                    Text(lesson.implication).font(.caption)
                                    Text("Next season: " + lesson.nextSeason).font(.caption)
                                }
                                Text(report.financial.cashVsProfit).font(.caption)
                            }
                        } else {
                            StoryCard { ForEach(result.goalOutcome.details, id: \.self) { Text($0) } }
                        }
                        StoryCard {
                            Text(model.usesTeammateEngine ? "Simulated values" : SeasonStory.prototypeLabel).font(.caption)
                            Text("Final cash: $\(result.final.cash)").font(.headline).accessibilityIdentifier("final-cash")
                            Text("Season profit: $\(result.final.profitSeason)")
                            Text("Score: \(result.score.total, specifier: "%.0f") / 100")
                        }
                        ForEach(result.monthlyProfit, id: \.month) { item in
                            StoryCard { Text(item.month.uppercased()).font(.headline); Text("Profit $\(item.profit) · Cash $\(item.cashEnd)") }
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
            StoryCard {
                RushHourEyebrow(text: "Your mission")
                Text(mission.title).font(.headline)
                Text(mission.summary).font(.subheadline)
                ForEach(mission.criteria, id: \.id) { item in Text(item.display).font(.subheadline) }
                if let note = mission.targetNote { Text(note).font(.caption) }
                Text("Day \(mission.daysCompleted) of \(mission.totalDays). Progress can change as the season continues.").font(.caption)
                DisclosureGroup("Why these targets matter") {
                    ForEach(mission.criteria, id: \.id) { item in
                        VStack(alignment: .leading, spacing: 4) { Text(item.meaning); Text(item.action) }.font(.caption).padding(.vertical, 4)
                    }
                }
            }.accessibilityIdentifier("mission-tracker")
        }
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
                StoryCard {
                    RushHourEyebrow(text: "Plan preview")
                    switch model.planPreview {
                    case .success(let preview):
                        Text("Upfront cost: $\(preview.upfrontCost) · Cash afterward: $\(preview.cashAfterUpfront)").font(.headline).accessibilityIdentifier("plan-upfront")
                        Text("Available after reserve: $\(preview.spendableCashAfterUpfront)")
                        Text("Estimated monthly wages: $\(preview.estimatedMonthlyWages)").accessibilityIdentifier("plan-estimated-wages")
                        Text("Monthly rent: $\(preview.monthlyRent) · Other fixed costs: $\(preview.otherFixedCosts)")
                        Text("Menu price: $\(preview.menuPrice, specifier: "%.2f") · Delivery delay risk: \(preview.deliveryDelayRiskPct)%")
                        Text("First-week stock: target \(preview.firstWeekStock.targetMeals) meals; affordable purchase \(preview.firstWeekStock.affordablePurchaseMeals) meals, estimated $\(preview.firstWeekStock.estimatedPurchaseCost).")
                        ForEach(preview.weeks, id: \.week) { week in
                            Text("Week \(week.week): expected \(week.expectedMeals) meals (range \(week.lowerDemand)–\(week.upperDemand)); capacity \(week.capacityMeals). Peak: \(week.peakDay), \(week.peakLoadPct)% of capacity.")
                                .font(.subheadline)
                        }
                        ForEach(Array((preview.missionImplications ?? []).enumerated()), id: \.offset) { _, item in Text(item).font(.caption) }
                        ForEach(Array(preview.warnings.enumerated()), id: \.offset) { _, warning in Text(warning).font(.caption).foregroundStyle(RushHourTheme.tomato) }
                        Text(preview.assumptions).font(.caption).foregroundStyle(RushHourTheme.muted)
                    case .failure(let error):
                        Text(error.message).foregroundStyle(RushHourTheme.tomato)
                        Text("Adjust your reserve, training, supplier or promotion budget, then review the preview again.").font(.caption)
                    case nil:
                        Text("The preview is unavailable. Try reopening this screen.").font(.subheadline)
                    }
                }
                Text("These are estimates, not guaranteed outcomes. Your decisions and demand will change the actual result.").font(.caption)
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
                StoryCard {
                    Text(model.usesTeammateEngine ? "Simulated values" : SeasonStory.prototypeLabel).font(.caption)
                    Text("Final cash: $\(entry.result.final.cash)").font(.headline).accessibilityIdentifier("history-final-cash")
                    Text("Season profit: $\(entry.result.final.profitSeason)")
                    Text("Score: \(entry.result.score.total, specifier: "%.0f") / 100")
                    ForEach(entry.result.goalOutcome.details, id: \.self) { Text($0) }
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
