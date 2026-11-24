import SwiftUI

/// Composition preview only: this view does not implement campaign outcomes.
private enum Composition: String, CaseIterable, Identifiable {
    case welcome, service, decision
    var id: String { rawValue }
    var title: String { rawValue.capitalized }
}

struct RestaurantPreview: View {
    @StateObject private var scene = RestaurantScene()
    @Environment(\.scenePhase) private var phase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.dynamicTypeSize) private var typeSize
    @State private var composition: Composition = .welcome
    @State private var showStudio = false
    @State private var selectedReply: String?

    var body: some View {
        GeometryReader { geometry in
            ScrollView {
                VStack(alignment: .leading, spacing: 22) {
                    masthead
                    title
                    restaurant(width: geometry.size.width - RushHourTheme.gutter * 2)
                    if composition == .welcome { welcomeCard }
                    if composition == .service { serviceCard }
                    if composition == .decision { decisionCard }
                    if composition != .decision { footer }
                }
                .padding(.horizontal, RushHourTheme.gutter)
                .padding(.top, 12).padding(.bottom, 24)
                .frame(maxWidth: 520).frame(maxWidth: .infinity)
            }
            .safeAreaInset(edge: .bottom, spacing: 0) {
                if composition != .decision { actionBar }
            }
        }
        .background(RushHourTheme.cream.ignoresSafeArea())
        .foregroundStyle(RushHourTheme.ink)
        .sheet(isPresented: $showStudio) { studio }
        .onChange(of: phase, initial: true) { _, value in scene.setActive(value == .active) }
        .onChange(of: reduceMotion, initial: true) { _, value in scene.setReducedMotion(value) }
        .onChange(of: composition, initial: true) { _, value in configureScene(for: value) }
        .task {
            #if DEBUG
            let arguments = ProcessInfo.processInfo.arguments
            if let index = arguments.firstIndex(of: "--composition"), arguments.indices.contains(index + 1),
               let value = Composition(rawValue: arguments[index + 1]) {
                composition = value
            }
            #endif
        }
    }

    private var masthead: some View {
        Group {
            if typeSize.isAccessibilitySize {
                VStack(alignment: .leading, spacing: 12) { brand; previewButton }
            } else {
                HStack { brand; Spacer(minLength: 8); previewButton }
            }
        }
    }

    private var brand: some View {
        HStack(spacing: 8) {
            Text("R").font(.system(size: 17, weight: .black, design: .rounded))
                .frame(width: 32, height: 32).foregroundStyle(.white)
                .background(RushHourTheme.tomato, in: RoundedRectangle(cornerRadius: 10))
                .accessibilityHidden(true)
            Text("RUSHHOUR").font(.system(.subheadline, design: .rounded, weight: .black)).tracking(2)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    private var previewButton: some View {
        Button { showStudio = true } label: {
            Text("Preview").font(.caption.weight(.semibold))
                .fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, 12).padding(.vertical, 8).frame(minHeight: 44)
                .background(.white.opacity(0.7), in: Capsule())
        }.accessibilityLabel("Open design preview controls")
    }

    private var title: some View {
        VStack(alignment: .leading, spacing: 8) {
            RushHourEyebrow(text: composition == .welcome ? "One restaurant. Your story." : "October · Opening weekend")
            Text(composition == .welcome ? "A little place.\nA big first season." : composition == .service ? "The lunch rush is on." : "Your team needs you.")
                .font(.system(.largeTitle, design: .rounded, weight: .bold))
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityAddTraits(.isHeader)
            if composition == .welcome {
                Text("Good food, a busy room, and a few decisions that make all the difference.")
                    .font(.subheadline).foregroundStyle(RushHourTheme.muted)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private func restaurant(width: CGFloat) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            ZStack {
                RestaurantSceneView(controller: scene)
                    .frame(height: RushHourTheme.sceneHeight(width: min(width, 476), accessibility: typeSize.isAccessibilitySize))
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel("Small three dimensional restaurant. Entrance on the left, dining tables in front, kitchen and pickup at the back.")
                if let error = scene.errorMessage {
                    VStack(spacing: 12) {
                        Text("The restaurant couldn’t load").font(.headline)
                        Text(error).font(.caption)
                        Button("Try again") { Task { await scene.reload() } }
                    }.padding(20).background(RushHourTheme.paper)
                } else if !scene.ready {
                    ProgressView("Opening the doors…")
                        .padding(16).background(RushHourTheme.paper, in: Capsule())
                }
            }
            ViewThatFits(in: .horizontal) {
                HStack { sceneCaption; Spacer(minLength: 8); sceneStatus }
                VStack(alignment: .leading, spacing: 8) { sceneCaption; sceneStatus }
            }.padding(.horizontal, 16).padding(.vertical, 14)
                .background(RushHourTheme.paper)
        }
        .clipShape(RoundedRectangle(cornerRadius: RushHourTheme.radius))
        .overlay(RoundedRectangle(cornerRadius: RushHourTheme.radius).strokeBorder(RushHourTheme.line, lineWidth: 1))
    }

    private var sceneCaption: some View {
        Label("Little Table", systemImage: "sparkle")
            .font(.subheadline.weight(.semibold))
            .accessibilityIdentifier("restaurant-caption")
            .accessibilityValue(scene.ready ? "Ready" : "Loading")
    }
    private var sceneStatus: some View {
        Label(composition == .decision ? "Service paused" : composition == .welcome ? "Doors open soon" : "Service open",
              systemImage: composition == .decision ? "pause.fill" : "circle.fill")
            .font(.caption.weight(.medium)).foregroundStyle(RushHourTheme.sage)
            .fixedSize(horizontal: false, vertical: true)
    }

    private var welcomeCard: some View {
        VStack(alignment: .leading, spacing: 14) {
            HStack(alignment: .top) {
                Text("01").font(.system(.title2, design: .rounded, weight: .bold)).foregroundStyle(RushHourTheme.tomato)
                VStack(alignment: .leading, spacing: 4) {
                    Text("Make room for your first rush.").font(.headline)
                    Text("Meet the team. Plan the month. Find your rhythm.")
                        .font(.subheadline).foregroundStyle(RushHourTheme.muted)
                }
            }
            Rectangle().fill(RushHourTheme.line).frame(height: 1)
            Text("OCTOBER  →  JANUARY").font(.caption.weight(.bold)).tracking(1.4)
        }.fixedSize(horizontal: false, vertical: true)
    }

    private var serviceCard: some View {
        VStack(alignment: .leading, spacing: 16) {
            RushHourEyebrow(text: selectedReply == nil ? "On the floor" : "A moment with your team")
            Text(selectedReply == nil ? "A busy room starts with a ready team." : "You’ve heard Sam’s request.")
                .font(.title3.weight(.bold)).fixedSize(horizontal: false, vertical: true)
            Text(selectedReply ?? "Sam is watching the pickup counter. Take a moment to hear what the team needs.")
                .font(.subheadline).foregroundStyle(RushHourTheme.muted)
                .fixedSize(horizontal: false, vertical: true)
            if selectedReply != nil {
                Text("Preview response · no campaign progress is saved.")
                    .font(.caption).foregroundStyle(RushHourTheme.muted)
            }
        }.padding(20).frame(maxWidth: .infinity, alignment: .leading)
            .background(RushHourTheme.paper, in: RoundedRectangle(cornerRadius: 22))
    }

    private var decisionCard: some View {
        VStack(alignment: .leading, spacing: 18) {
            HStack(alignment: .center, spacing: 12) {
                Text("S").font(.system(.title2, design: .rounded, weight: .bold))
                    .frame(width: 48, height: 48).background(RushHourTheme.cream, in: Circle())
                    .accessibilityHidden(true)
                VStack(alignment: .leading, spacing: 3) {
                    Text("Sam").font(.headline)
                    Text("Your shift lead").font(.caption).foregroundStyle(RushHourTheme.muted)
                }
            }
            Text("“Pickup orders are piling up. Can someone give me a hand before the next tables arrive?”")
                .font(.title3.weight(.medium)).fixedSize(horizontal: false, vertical: true)
            VStack(spacing: 10) {
                reply("I’ll help at pickup", detail: "Give Sam some breathing room.", response: "“Thanks. I’ll sort the orders while you hand them out.”")
                reply("Let’s keep our stations", detail: "Keep the dining room covered.", response: "“Okay. I’ll call out if the pickup queue gets longer.”")
            }
            Button("Back to the restaurant") { composition = .service }
                .font(.subheadline.weight(.semibold)).frame(maxWidth: .infinity, minHeight: 44)
                .foregroundStyle(RushHourTheme.muted)
        }.padding(20).frame(maxWidth: .infinity, alignment: .leading)
            .background(RushHourTheme.paper, in: RoundedRectangle(cornerRadius: RushHourTheme.radius))
    }

    private func reply(_ text: String, detail: String, response: String) -> some View {
        Button {
            selectedReply = response
            composition = .service
        } label: {
            VStack(alignment: .leading, spacing: 5) {
                Text(text).font(.headline)
                Text(detail).font(.subheadline).foregroundStyle(RushHourTheme.muted)
            }.fixedSize(horizontal: false, vertical: true)
                .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading).padding(16)
                .background(RushHourTheme.cream, in: RoundedRectangle(cornerRadius: 16))
                .overlay(RoundedRectangle(cornerRadius: 16).strokeBorder(RushHourTheme.line, lineWidth: 1))
        }.buttonStyle(.plain)
    }

    private var footer: some View {
        Text(composition == .welcome ? "A first look at your restaurant. Full season coming next." : "Take your time. The team waits while you decide.")
            .font(.caption).foregroundStyle(RushHourTheme.muted)
            .fixedSize(horizontal: false, vertical: true)
    }

    private var actionBar: some View {
        VStack(spacing: 0) {
            Rectangle().fill(RushHourTheme.line).frame(height: 1)
            Button(composition == .welcome ? "Step inside" : "Hear Sam’s request") {
                composition = composition == .welcome ? .service : .decision
            }.buttonStyle(RushHourPrimaryButton())
                .padding(.horizontal, RushHourTheme.gutter).padding(.vertical, 12)
                .frame(maxWidth: 520)
        }.frame(maxWidth: .infinity).background(RushHourTheme.cream)
    }

    private func configureScene(for composition: Composition) {
        scene.setMode(composition == .service ? .walk : .idle)
        scene.setPresentationPaused(composition == .decision)
    }

    private var studio: some View {
        NavigationStack {
            Form {
                Section("Composition") {
                    Picker("Screen", selection: $composition) {
                        ForEach(Composition.allCases) { Text($0.title).tag($0) }
                    }
                    Text("Design preview only. Choices show sample dialogue; they do not calculate or save game outcomes.")
                        .font(.caption)
                }
                Section("Animation check") {
                    Picker("Movement", selection: Binding(get: { scene.mode }, set: { scene.setMode($0) })) {
                        ForEach(PreviewMotion.allCases) { Text($0.title).tag($0) }
                    }.accessibilityIdentifier("motion-picker")
                    Toggle("Six characters", isOn: Binding(get: { scene.actorCount == 6 }, set: { scene.setActorCount($0 ? 6 : 3) })).accessibilityIdentifier("cast-toggle")
                    Button(scene.userPaused ? "Resume animation" : "Pause animation") { scene.togglePause() }
                    if composition == .decision { Text("Decision layout keeps movement paused.").font(.caption) }
                    if reduceMotion { Text("System Reduce Motion is on.").font(.caption) }
                }.disabled(!scene.ready)
                Section("Scene check") {
                    Text(scene.assetSummary).accessibilityIdentifier("asset-audit")
                    Text("\(scene.actorCount) active characters").accessibilityIdentifier("actor-audit")
                    Text("Cast: Sam, Customer A, Customer B").accessibilityIdentifier("cast-audit")
                    Text("\(scene.fps) update FPS · \(scene.meshCount) model parts")
                    Text("Clips: \(scene.clipSummary)")
                    Button("Reload scene") { Task { await scene.reload() } }
                }
            }.navigationTitle("Preview controls")
                .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { showStudio = false } } }
        }.tint(RushHourTheme.tomato)
    }
}
