import SwiftUI

struct ScreenLayout<Content: View>: View {
    var eyebrow: String
    var title: String
    var subtitle: String? = nil
    var action: String? = nil
    var actionEnabled = true
    var perform: () -> Void = {}
    @ViewBuilder var content: () -> Content

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 22) {
                VStack(alignment: .leading, spacing: 10) {
                    RushHourEyebrow(text: eyebrow)
                    Text(title).font(.system(.largeTitle, design: .rounded, weight: .bold))
                        .fixedSize(horizontal: false, vertical: true).accessibilityAddTraits(.isHeader)
                        .accessibilityIdentifier("screen-title")
                    if let subtitle {
                        Text(subtitle).font(.subheadline).foregroundStyle(RushHourTheme.muted)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
                content()
            }.padding(.horizontal, RushHourTheme.gutter).padding(.vertical, 20)
                .frame(maxWidth: 520).frame(maxWidth: .infinity)
        }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            if let action {
                VStack(spacing: 0) {
                    Rectangle().fill(RushHourTheme.line).frame(height: 1)
                    Button(action, action: perform).buttonStyle(RushHourPrimaryButton())
                        .disabled(!actionEnabled).opacity(actionEnabled ? 1 : 0.55)
                        .accessibilityIdentifier("primary-action")
                        .padding(.horizontal, RushHourTheme.gutter).padding(.vertical, 12).frame(maxWidth: 520)
                }.frame(maxWidth: .infinity).background(RushHourTheme.cream)
            }
        }
        .background(RushHourTheme.cream.ignoresSafeArea()).foregroundStyle(RushHourTheme.ink)
    }
}

struct StoryCard<Content: View>: View {
    @ViewBuilder var content: () -> Content
    var body: some View {
        VStack(alignment: .leading, spacing: 14, content: content)
            .frame(maxWidth: .infinity, alignment: .leading).padding(20)
            .background(RushHourTheme.paper, in: RoundedRectangle(cornerRadius: 22))
    }
}

struct InfoGroupItem: Identifiable {
    let id: String
    let title: String
    let value: String
    let symbol: String
    let details: [String]
    var tone: MetricTone = .neutral
}

/// One explanation panel shared by the selected item in a group.
struct GroupedInfoCard<Header: View>: View {
    let title: String
    let items: [InfoGroupItem]
    var grid = true
    var overview: [String] = []
    var inlineDetails = false
    @ViewBuilder var header: () -> Header
    @State private var selectedID: String?
    @State private var showingOverview = false

    private func itemView(_ item: InfoGroupItem) -> some View {
        VStack(alignment: .leading, spacing: 8) {
          HStack(alignment: .top, spacing: 4) {
            VStack(alignment: .leading, spacing: 6) {
                Image(systemName: item.symbol).foregroundStyle(item.tone.color).accessibilityHidden(true)
                if !item.value.isEmpty { Text(item.value).font(.headline).accessibilityIdentifier(item.id == "plan-wages" ? "plan-estimated-wages" : item.id) }
                Text(item.title).font(.subheadline).fixedSize(horizontal: false, vertical: true)
            }.frame(maxWidth: .infinity, alignment: .leading)
            Button { selectedID = selectedID == item.id ? nil : item.id } label: {
                Image(systemName: selectedID == item.id ? "info.circle.fill" : "info.circle")
                    .frame(width: 44, height: 44).contentShape(Rectangle())
            }.buttonStyle(.plain).foregroundStyle(RushHourTheme.tomato)
                .accessibilityLabel("\(selectedID == item.id ? "Hide" : "Show") details for \(item.title)")
                .accessibilityIdentifier("info-\(item.id)")
          }
          if inlineDetails && selectedID == item.id { detailPanel(item) }
        }.padding(12).frame(maxWidth: .infinity, minHeight: 100, alignment: .topLeading)
            .background(item.tone.background, in: RoundedRectangle(cornerRadius: 16))
    }

    private func detailPanel(_ item: InfoGroupItem) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            ForEach(Array(item.details.enumerated()), id: \.offset) { index, detail in
                Text(detail).font(.subheadline).foregroundStyle(RushHourTheme.muted)
                    .fixedSize(horizontal: false, vertical: true)
                    .accessibilityIdentifier("details-\(item.id)-\(index)")
            }
        }.frame(maxWidth: .infinity, alignment: .leading)
    }

    var body: some View {
        StoryCard {
            HStack {
                Text(title).font(.headline)
                Spacer()
                if !overview.isEmpty {
                    Button { showingOverview.toggle() } label: {
                        Image(systemName: showingOverview ? "info.circle.fill" : "info.circle").frame(width: 44, height: 44)
                    }.buttonStyle(.plain).foregroundStyle(RushHourTheme.tomato)
                        .accessibilityLabel("\(showingOverview ? "Hide" : "Show") details for \(title)")
                        .accessibilityIdentifier("info-mission-overview")
                }
            }
            if showingOverview { ForEach(Array(overview.enumerated()), id: \.offset) { _, text in Text(text).font(.subheadline).foregroundStyle(RushHourTheme.muted) } }
            header()
            if grid {
                Grid(alignment: .topLeading, horizontalSpacing: 10, verticalSpacing: 10) {
                    ForEach(Array(stride(from: 0, to: items.count, by: 2)), id: \.self) { index in
                        GridRow {
                            itemView(items[index])
                            if index + 1 < items.count { itemView(items[index + 1]) }
                        }
                    }
                }
            } else {
                VStack(spacing: 8) { ForEach(items) { itemView($0) } }
            }
            if !inlineDetails, let item = items.first(where: { $0.id == selectedID }) {
                VStack(alignment: .leading, spacing: 6) {
                    Text(item.title).font(.subheadline.weight(.semibold))
                    detailPanel(item)
                }.frame(maxWidth: .infinity, alignment: .leading)
                    .padding(12).background(RushHourTheme.cream, in: RoundedRectangle(cornerRadius: 14))
            }
        }
    }
}

/// A compact, tappable explanation that leaves the important number or status visible.
struct VisualInfoCard<Content: View>: View {
    let title: String
    let symbol: String
    let details: [String]
    let identifier: String
    @ViewBuilder var content: () -> Content
    @State private var expanded = false

    var body: some View {
        StoryCard {
            HStack(spacing: 10) {
                Image(systemName: symbol).font(.headline).foregroundStyle(RushHourTheme.tomato)
                    .frame(width: 34, height: 34).background(RushHourTheme.cream, in: RoundedRectangle(cornerRadius: 10))
                    .accessibilityHidden(true)
                Text(title).font(.headline)
                Spacer(minLength: 0)
                Button { expanded.toggle() } label: {
                    Image(systemName: expanded ? "info.circle.fill" : "info.circle")
                        .frame(width: 44, height: 44).contentShape(Rectangle())
                }.buttonStyle(.plain).foregroundStyle(RushHourTheme.tomato)
                    .accessibilityLabel(expanded ? "Hide details for \(title)" : "Show details for \(title)")
                    .accessibilityIdentifier("info-\(identifier)")
            }
            content()
            if expanded {
                VStack(alignment: .leading, spacing: 8) {
                    ForEach(Array(details.enumerated()), id: \.offset) { index, detail in
                        Text(detail).font(.subheadline).foregroundStyle(RushHourTheme.muted)
                            .fixedSize(horizontal: false, vertical: true)
                            .accessibilityIdentifier("details-\(identifier)-\(index)")
                    }
                }
            }
        }
    }
}

struct MetricTile: View {
    let title: String
    let value: String
    let symbol: String
    var identifier: String = ""
    var tone: MetricTone = .neutral
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Image(systemName: symbol).foregroundStyle(tone.color).accessibilityHidden(true)
            Text(value).font(.system(.title3, design: .rounded, weight: .bold))
                .minimumScaleFactor(0.7).accessibilityIdentifier(identifier)
            Text(title).font(.caption).foregroundStyle(RushHourTheme.muted)
        }.frame(maxWidth: .infinity, minHeight: 88, alignment: .leading).padding(12)
            .background(tone.background, in: RoundedRectangle(cornerRadius: 16))
    }
}

enum MetricTone {
    case good, caution, risk, neutral
    var color: Color {
        switch self {
        case .good: RushHourTheme.sage
        case .caution: .orange
        case .risk: RushHourTheme.tomato
        case .neutral: RushHourTheme.tomato
        }
    }
    var background: Color {
        switch self {
        case .good: RushHourTheme.sage.opacity(0.12)
        case .caution: Color.orange.opacity(0.13)
        case .risk: RushHourTheme.tomato.opacity(0.11)
        case .neutral: RushHourTheme.cream
        }
    }
}

/// The bar is clamped visually, while the exact, potentially negative number is always shown.
struct MetricBar: View {
    let title: String
    let value: String
    let fraction: Double
    var negative = false
    var tone: MetricTone? = nil
    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack { Text(title).font(.subheadline); Spacer(); Text(value).font(.subheadline.weight(.semibold)) }
            GeometryReader { geometry in
                ZStack(alignment: .leading) {
                    Capsule().fill(RushHourTheme.line.opacity(0.55))
                    Capsule().fill(tone?.color ?? (negative ? RushHourTheme.tomato : RushHourTheme.sage))
                        .frame(width: geometry.size.width * CGFloat(min(1, max(0, fraction))))
                }
            }.frame(height: 8).accessibilityHidden(true)
        }
    }
}

struct StatusChip: View {
    let label: String
    let tone: MetricTone
    var body: some View {
        Label(label, systemImage: tone == .good ? "checkmark.circle.fill" : tone == .caution ? "exclamationmark.circle.fill" : tone == .risk ? "xmark.circle.fill" : "info.circle.fill")
            .font(.caption.weight(.semibold)).foregroundStyle(tone.color)
            .padding(.horizontal, 10).padding(.vertical, 7)
            .background(tone.background, in: Capsule())
    }
}

struct OptionCard: View {
    let title: String
    let detail: String
    let selected: Bool
    var enabled = true
    var reason: String? = nil
    var hints: [String] = []
    let action: () -> Void
    var body: some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 8) {
                HStack(alignment: .top, spacing: 10) {
                    Text(selected ? "●" : "○").accessibilityHidden(true)
                    Text(title).font(.headline)
                }
                Text(detail).font(.subheadline).foregroundStyle(RushHourTheme.muted)
                ForEach(Array(hints.enumerated()), id: \.offset) { _, hint in
                    Text(hint).font(.caption).foregroundStyle(RushHourTheme.ink)
                        .accessibilityIdentifier("choice-hint")
                }
                if let reason { Text(reason).font(.caption).foregroundStyle(RushHourTheme.muted) }
            }.fixedSize(horizontal: false, vertical: true)
                .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading).padding(18)
                .background(selected ? RushHourTheme.cream : RushHourTheme.paper, in: RoundedRectangle(cornerRadius: 20))
                .overlay(RoundedRectangle(cornerRadius: 20).strokeBorder(selected ? RushHourTheme.tomato : RushHourTheme.line, lineWidth: selected ? 2 : 1))
        }.buttonStyle(.plain).disabled(!enabled)
            .accessibilityValue(selected ? "Selected" : enabled ? "Not selected" : "Unavailable")
            .accessibilityAddTraits(selected ? .isSelected : [])
    }
}

/// Discloses option details only when the player taps the info button.
struct ChoiceOptionCard: View {
    let choice: DecisionChoice
    let selected: Bool
    let preview: () -> DecisionPreview?
    let action: () -> Void
    @State private var expanded = false

    private func impactValue(_ value: EngineJSON, unit: String) -> String {
        switch value {
        case .number(let number):
            let formatted = number.formatted(.number.precision(.fractionLength(0...2)))
            return unit == "$" ? "$\(formatted)" : "\(formatted)\(unit)"
        case .string(let text): return text.replacingOccurrences(of: "_", with: " ")
        default: return "—"
        }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .center, spacing: 8) {
                Button(action: action) {
                    HStack {
                        Text(selected ? "●" : "○").accessibilityHidden(true)
                        Text(choice.label).font(.headline).multilineTextAlignment(.leading)
                        Spacer(minLength: 0)
                    }.frame(maxWidth: .infinity, minHeight: 44, alignment: .leading).contentShape(Rectangle())
                }.buttonStyle(.plain).disabled(!choice.enabled)
                    .accessibilityIdentifier("choice-\(choice.id)")
                    .accessibilityValue(selected ? "Selected" : choice.enabled ? "Not selected" : "Unavailable")
                    .accessibilityAddTraits(selected ? .isSelected : [])
                Button { expanded.toggle() } label: {
                    Image(systemName: expanded ? "info.circle.fill" : "info.circle")
                        .frame(width: 44, height: 44).contentShape(Rectangle())
                }.buttonStyle(.plain).foregroundStyle(RushHourTheme.tomato)
                    .accessibilityLabel(expanded ? "Hide details for \(choice.label)" : "Show details for \(choice.label)")
                    .accessibilityIdentifier("choice-info-\(choice.id)")
            }
            if let reason = choice.disabledReason, !choice.enabled { Text(reason).font(.caption).foregroundStyle(RushHourTheme.muted) }
            if expanded {
                Text(choice.detail).font(.subheadline).foregroundStyle(RushHourTheme.muted)
                    .accessibilityIdentifier("choice-detail-\(choice.id)")
                ForEach(Array(choice.hints.enumerated()), id: \.offset) { _, hint in Text(hint).font(.caption) }
                if choice.enabled, let result = preview() {
                    Text("Immediate effect").font(.caption.weight(.semibold))
                    if let impacts = result.immediate, !impacts.isEmpty {
                        ForEach(Array(impacts.enumerated()), id: \.offset) { _, impact in
                            VStack(alignment: .leading, spacing: 5) {
                                Text(impact.label).font(.caption.weight(.semibold))
                                    .accessibilityIdentifier(impact.label == impacts.first?.label ? "decision-preview-\(choice.id)" : "impact-\(choice.id)-\(impact.label)")
                                HStack {
                                    Text(impactValue(impact.before, unit: impact.unit))
                                    Image(systemName: "arrow.right").accessibilityLabel("changes to")
                                    Text(impactValue(impact.after, unit: impact.unit)).fontWeight(.semibold)
                                }.font(.subheadline)
                            }.frame(maxWidth: .infinity, alignment: .leading).padding(10)
                                .background(RushHourTheme.cream, in: RoundedRectangle(cornerRadius: 12))
                        }
                        Text("These are immediate changes. Later sales, ratings and waits depend on what happens during service.").font(.caption).foregroundStyle(RushHourTheme.muted)
                    } else {
                        Text(result.summary).font(.subheadline).accessibilityIdentifier("decision-preview-\(choice.id)")
                    }
                    InfoTip(title: "how this preview works", detail: result.assumptions)
                } else if choice.enabled {
                    Text("Immediate preview unavailable; review the description above.").font(.caption)
                }
            }
        }.frame(maxWidth: .infinity, alignment: .leading).padding(18)
            .background(selected ? RushHourTheme.cream : RushHourTheme.paper, in: RoundedRectangle(cornerRadius: 20))
            .overlay(RoundedRectangle(cornerRadius: 20).strokeBorder(selected ? RushHourTheme.tomato : RushHourTheme.line, lineWidth: selected ? 2 : 1))
    }
}

struct InfoTip: View {
    let title: String
    let detail: String
    var identifier: String? = nil
    @State private var expanded = false
    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Button { expanded.toggle() } label: {
                Label(expanded ? "Hide \(title) details" : "About \(title)", systemImage: expanded ? "info.circle.fill" : "info.circle")
                    .font(.caption.weight(.semibold)).frame(minHeight: 44, alignment: .leading)
            }.buttonStyle(.plain).foregroundStyle(RushHourTheme.tomato)
                .accessibilityIdentifier("plan-info-\(identifier ?? title)")
            if expanded { Text(detail).font(.caption).foregroundStyle(RushHourTheme.muted) }
        }
    }
}

struct RestaurantCard: View {
    @StateObject private var scene: RestaurantScene
    @Environment(\.scenePhase) private var phase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.dynamicTypeSize) private var textSize
    let movement: Bool
    var serving = false
    var paused = false
    var speaker = false
    @State private var visible = false

    init(movement: Bool, serving: Bool = false, paused: Bool = false, speaker: Bool = false) {
        self.movement = movement; self.serving = serving; self.paused = paused; self.speaker = speaker
        _scene = StateObject(wrappedValue: RestaurantScene(failFirstLoad: AppServices.failFirstSceneLoad))
    }
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            ZStack {
                RestaurantSceneView(controller: scene)
                    .frame(height: speaker ? 200 : RushHourTheme.appSceneHeight(accessibility: textSize.isAccessibilitySize))
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel(speaker ? "Sam, your shift lead, is listening. Service is paused." : "Little Table, a small three dimensional restaurant with Sam, two customer seats, and a pickup counter.")
                    .accessibilityIdentifier("restaurant-viewport")
                if scene.errorMessage != nil {
                    VStack(spacing: 12) {
                        Text("The restaurant couldn’t open").font(.headline)
                            .fixedSize(horizontal: false, vertical: true)
                        Text("You can keep playing or reload the room.").font(.subheadline)
                            .fixedSize(horizontal: false, vertical: true)
                        Button { Task { await scene.reload() } } label: {
                            Text("Reload restaurant").fixedSize(horizontal: false, vertical: true)
                                .frame(minHeight: 44)
                        }
                    }.padding(20).frame(maxWidth: .infinity)
                        .background(RushHourTheme.paper).accessibilityIdentifier("scene-error")
                } else if !scene.ready {
                    ProgressView("Opening the doors…").padding().background(RushHourTheme.paper, in: Capsule())
                }
            }.frame(minHeight: speaker ? 200 : RushHourTheme.appSceneHeight(accessibility: textSize.isAccessibilitySize))
            VStack(alignment: .leading, spacing: 5) {
                Text(speaker ? "Sam · Your shift lead" : "Little Table").font(.headline)
                    .accessibilityIdentifier("app-restaurant-caption")
                    .accessibilityValue(scene.ready ? "Ready" : scene.errorMessage == nil ? "Loading" : "Unavailable")
                Text(paused ? "Service paused · take your time" : serving ? "The team is on the floor" : "One restaurant. Your story.")
                    .font(.caption).foregroundStyle(RushHourTheme.muted)
                if serving {
                    Text(scene.serviceSummary).font(.caption).foregroundStyle(RushHourTheme.muted)
                        .accessibilityIdentifier("service-summary")
                }
            }.padding(16).frame(maxWidth: .infinity, alignment: .leading).background(RushHourTheme.paper)
        }.clipShape(RoundedRectangle(cornerRadius: RushHourTheme.radius))
            .overlay(RoundedRectangle(cornerRadius: RushHourTheme.radius).strokeBorder(RushHourTheme.line, lineWidth: 1))
            .onAppear { visible = true; updatePlayback() }
            .onDisappear { visible = false; scene.setActive(false) }
            .onChange(of: phase) { _, _ in updatePlayback() }
            .onChange(of: reduceMotion) { _, _ in updatePlayback() }
            .onChange(of: movement) { _, _ in updatePlayback() }
            .onChange(of: paused) { _, _ in updatePlayback() }
    }
    private func updatePlayback() {
        scene.setActive(visible && phase == .active)
        scene.setPresentation(speaker ? .speaker : serving ? .service : .welcome)
        scene.setReducedMotion(reduceMotion || !movement)
        scene.setPresentationPaused(paused && !speaker)
    }
}

/// Text remains available in full to accessibility; the reveal is optional decoration.
struct DialogueCard: View {
    let text: String
    let movement: Bool
    var identifier = "decision-dialogue"
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.accessibilityVoiceOverEnabled) private var voiceOver
    @Environment(\.scenePhase) private var phase
    @State private var revealed = 0

    var body: some View {
        StoryCard {
            Text(text).font(.title3).hidden()
                .overlay(alignment: .topLeading) { Text(String(text.prefix(revealed))).font(.title3).accessibilityHidden(true) }
                .accessibilityHidden(false).accessibilityLabel(text).accessibilityIdentifier(identifier)
            if revealed < text.count {
                Button("Show full message") { revealed = text.count }
                    .font(.subheadline.weight(.semibold)).frame(minHeight: 44)
                    .accessibilityIdentifier("show-full-message")
            }
        }
        .onChange(of: text) { _, _ in revealed = 0 }
        .task(id: "\(text)|\(movement)|\(reduceMotion)|\(voiceOver)|\(phase)") {
            if reduceMotion || voiceOver || !movement { revealed = text.count; return }
            guard phase == .active else { return }
            while revealed < text.count && !Task.isCancelled {
                do { try await Task.sleep(for: .milliseconds(22)) } catch { return }
                revealed += 1
            }
        }
    }
}
