import SwiftUI

struct AppShell: View {
    @StateObject private var model = AppModel(source: AppServices.makeCampaignDataSource())
    @State private var showDesignPreview = false

    var body: some View {
        NavigationStack(path: $model.path) {
            home
                .navigationTitle("RushHour").navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItemGroup(placement: .topBarTrailing) {
                        Button("History", systemImage: "clock.arrow.circlepath") { model.open(.history) }
                        Button("Settings", systemImage: "gearshape") { model.open(.settings) }
                    }
                }
                .navigationDestination(for: AppRoute.self) { route in
                    destination(route).navigationTitle(route.title).navigationBarTitleDisplayMode(.inline)
                }
        }.tint(RushHourTheme.tomato)
            .task { await model.load() }
            .sheet(isPresented: $showDesignPreview) {
                NavigationStack {
                    RestaurantPreview().toolbar {
                        ToolbarItem(placement: .confirmationAction) { Button("Done") { showDesignPreview = false } }
                    }
                }
            }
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
                subtitle: "Your restaurant preview didn’t load. Give it another try.", action: "Try again",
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
            ScreenLayout(eyebrow: "One restaurant. Your story.", title: "A little place.\nA big first season.",
                subtitle: "Good food, a busy room, and a few decisions that make all the difference.",
                action: "Start preview", perform: model.startPreview) {
                    RestaurantCard(movement: model.restaurantMovement)
                    StoryCard {
                        RushHourEyebrow(text: "October → January")
                        Text("Make room for your first rush.").font(.headline)
                        Text("Meet your team and try an opening-weekend plan.").font(.subheadline)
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
        switch route {
        case .scenario:
            ScreenLayout(eyebrow: "Your first season", title: data.scenario.title, subtitle: data.scenario.summary,
                action: "See October’s forecast", perform: { model.open(.forecast) }) {
                    StoryCard {
                        RushHourEyebrow(text: "The starting point")
                        ForEach(data.scenario.highlights, id: \.self) { Text($0).font(.body) }
                    }
                    previewNote
                }
        case .forecast:
            ScreenLayout(eyebrow: "\(data.month) · Look ahead", title: data.forecast,
                subtitle: "A little preparation goes a long way.", action: "Make a plan", perform: { model.open(.planning) }) {
                    StoryCard {
                        RushHourEyebrow(text: "What to watch")
                        ForEach(data.risks, id: \.self) { Text($0).fixedSize(horizontal: false, vertical: true) }
                    }
                    Text("Sample forecast · opening weekend").font(.caption).foregroundStyle(RushHourTheme.muted)
                }
        case .planning:
            ScreenLayout(eyebrow: "\(data.month) · Before the doors open", title: "Give your team a plan.",
                subtitle: "Choose where to focus for the opening rush.", action: "Open for service",
                actionEnabled: model.selectedPlan != nil, perform: { model.open(.service) }) {
                    ForEach(data.plans) { plan in
                        OptionCard(title: plan.title, detail: plan.detail, selected: model.selectedPlanID == plan.id,
                            enabled: plan.enabled, reason: plan.disabledReason) { model.selectPlan(plan.id) }
                            .accessibilityIdentifier("plan-\(plan.id)")
                    }
                    Text(model.selectedPlan == nil ? "Select a plan to continue." : "You can come back and change this preview plan.")
                        .font(.caption).foregroundStyle(RushHourTheme.muted)
                }
        case .service:
            ScreenLayout(eyebrow: "\(data.month) · Opening weekend", title: "The lunch rush is on.",
                action: "Hear Sam’s request", perform: { model.open(.decision) }) {
                    RestaurantCard(movement: model.restaurantMovement, serving: true)
                    StoryCard {
                        RushHourEyebrow(text: "Your focus")
                        Text(model.selectedPlan?.title ?? "Your team is ready").font(.headline)
                        Text("Sam is watching the pickup counter. Take a moment to hear what the team needs.").font(.subheadline)
                    }
                }
        case .decision:
            ScreenLayout(eyebrow: "\(data.month) · A moment with your team", title: "Your team needs you.",
                action: "Review October", actionEnabled: model.selectedChoice != nil, perform: { model.open(.review) }) {
                    RestaurantCard(movement: model.restaurantMovement, paused: true)
                    StoryCard {
                        Text(data.speaker).font(.title2.weight(.bold)).accessibilityAddTraits(.isHeader)
                        Text(data.role).font(.caption).foregroundStyle(RushHourTheme.muted)
                        Text("“\(data.request)”").font(.title3).fixedSize(horizontal: false, vertical: true)
                    }
                    ForEach(data.choices) { choice in
                        OptionCard(title: choice.title, detail: choice.detail, selected: model.selectedChoiceID == choice.id) {
                            model.selectChoice(choice.id)
                        }.accessibilityIdentifier("choice-\(choice.id)")
                    }
                    if let choice = model.selectedChoice {
                        StoryCard {
                            RushHourEyebrow(text: "Sam’s response")
                            Text("“\(choice.response)”").fixedSize(horizontal: false, vertical: true)
                        }.accessibilityIdentifier("choice-response")
                    } else {
                        Text("Choose a reply to continue. Service waits for you.").font(.caption).foregroundStyle(RushHourTheme.muted)
                    }
                }
        case .review:
            ScreenLayout(eyebrow: "\(data.month) · Monthly review", title: "One rush. A little wiser.",
                subtitle: "Take a moment to look back at your opening weekend.", action: "Preview season results", perform: { model.open(.results) }) {
                    StoryCard {
                        RushHourEyebrow(text: "The plan you chose")
                        Text(model.selectedPlan?.title ?? "").font(.headline)
                        Text(model.selectedPlan?.detail ?? "").font(.subheadline)
                    }
                    StoryCard {
                        RushHourEyebrow(text: "Your moment with Sam")
                        Text(model.selectedChoice?.title ?? "").font(.headline)
                        Text(model.selectedChoice?.response ?? "").font(.subheadline)
                    }
                    Text("Preview review · season figures will appear here in the full game.")
                        .font(.caption).foregroundStyle(RushHourTheme.muted)
                }
        case .results:
            ScreenLayout(eyebrow: "Season results · Preview", title: "Small choices.\nA season of stories.",
                subtitle: "Your season summary will bring together the decisions, lessons, and moments that made Little Table yours.",
                action: "Back to the restaurant", perform: model.returnHome) {
                    StoryCard {
                        RushHourEyebrow(text: "Your October preview")
                        Text(model.selectedPlan?.title ?? "").font(.headline)
                        Text(model.selectedChoice?.title ?? "").font(.subheadline)
                    }
                    StoryCard {
                        Text("The rest of the season is ahead.").font(.headline)
                        Text("November, December, and January will follow. Full-season results are coming next.").font(.subheadline)
                    }
                    previewNote
                }
        case .history, .settings: EmptyView()
        }
    }

    private var history: some View {
        ScreenLayout(eyebrow: "Your past seasons", title: "Your story starts here.",
            subtitle: "Completed seasons will appear here. Preview sessions aren’t saved.",
            action: "Back to the restaurant", perform: model.returnHome) {
                StoryCard {
                    Text("No completed seasons yet").font(.headline).accessibilityIdentifier("history-empty")
                    Text("Every restaurant has a first day.").font(.subheadline)
                }
            }
    }

    private var settings: some View {
        ScreenLayout(eyebrow: "Make yourself at home", title: "A few small comforts.") {
            StoryCard {
                Text("Restaurant movement").font(.headline)
                Toggle("Animate the restaurant", isOn: $model.restaurantMovement).accessibilityIdentifier("movement-toggle")
                Text("Applies while the app is open. Your iPhone’s Reduce Motion setting is always respected.")
                    .font(.caption).foregroundStyle(RushHourTheme.muted)
            }
            StoryCard {
                Text("Playing as a guest").font(.headline)
                Text("No sign-in needed. Local saving is coming in a later version; this preview starts fresh when you reopen it.")
                    .font(.subheadline)
            }
            StoryCard {
                Text("Made with Kenney art").font(.headline)
                Text("Food Kit, Furniture Kit, and Mini Characters · CC0 1.0. Thank you, Kenney.").font(.subheadline)
                Text("Apple system typography and controls. RushHour’s room details and interface are original project work.")
                    .font(.caption).foregroundStyle(RushHourTheme.muted)
            }
            #if DEBUG
            Button("Open design preview") { showDesignPreview = true }.frame(minHeight: 44)
            #endif
        }
    }

    private var previewNote: some View {
        Text("A first look · this preview does not save season progress.")
            .font(.caption).foregroundStyle(RushHourTheme.muted).fixedSize(horizontal: false, vertical: true)
    }
}
