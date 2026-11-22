import SwiftUI

private enum Palette {
    static let cream = Color(red: 1, green: 0.965, blue: 0.898)
    static let ink = Color(red: 0.23, green: 0.165, blue: 0.125)
    static let tomato = Color(red: 0.91, green: 0.31, blue: 0.23)
}

struct RestaurantPreview: View {
    @StateObject private var scene = RestaurantScene()
    @Environment(\.scenePhase) private var phase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var showDiagnostics = false

    var body: some View {
        GeometryReader { geometry in
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    HStack {
                        VStack(alignment: .leading, spacing: 5) {
                            Text("RUSHHOUR").font(.system(size: 12, weight: .black, design: .rounded)).tracking(3)
                            Text("Your little restaurant")
                                .font(.system(size: 28, weight: .bold, design: .rounded))
                        }
                        Spacer()
                        Image(systemName: "fork.knife").font(.title3)
                            .frame(width: 46, height: 46).background(.white.opacity(0.8), in: Circle())
                            .accessibilityHidden(true)
                    }

                    HStack(spacing: 7) {
                        Circle().fill(Color(red: 0.37, green: 0.55, blue: 0.38)).frame(width: 7, height: 7)
                        Text("OCTOBER").font(.caption.weight(.bold)).tracking(1)
                        Spacer()
                        Text("Getting ready for service").font(.caption)
                    }.foregroundStyle(Palette.ink.opacity(0.65))

                    ZStack(alignment: .bottomLeading) {
                        RestaurantSceneView(controller: scene)
                            .frame(height: max(340, min(geometry.size.height * 0.5, 470)))
                            .accessibilityLabel("Three dimensional restaurant with tables, a kitchen counter and animated staff")
                        if let error = scene.errorMessage {
                            VStack(alignment: .leading, spacing: 12) {
                                Text("The restaurant couldn’t load").font(.headline)
                                Text(error).font(.caption)
                                Button("Try again") { Task { await scene.reload() } }
                            }.padding(24).frame(maxWidth: .infinity).background(Palette.cream)
                        } else if !scene.ready {
                            ProgressView("Opening the restaurant…")
                                .frame(maxWidth: .infinity, maxHeight: .infinity)
                        } else {
                            Label(scene.mode == .walk ? "A little bustle before opening" : "Room for a good day", systemImage: "sparkle")
                                .font(.caption.weight(.medium)).padding(.horizontal, 14).padding(.vertical, 10)
                                .background(.regularMaterial, in: Capsule()).padding(16)
                        }
                    }
                    .background(Color(red: 0.94, green: 0.87, blue: 0.75))
                    .clipShape(RoundedRectangle(cornerRadius: 28))

                    VStack(alignment: .leading, spacing: 15) {
                        HStack {
                            Text("Bring the room to life").font(.headline)
                            Spacer()
                            Button {
                                scene.togglePause()
                            } label: {
                                Image(systemName: scene.userPaused ? "play.fill" : "pause.fill")
                                    .frame(width: 44, height: 44).background(Palette.cream, in: Circle())
                            }.accessibilityLabel(scene.userPaused ? "Resume animation" : "Pause animation")
                        }
                        Text("Try a few movements while we prepare the first season.")
                            .font(.subheadline).foregroundStyle(Palette.ink.opacity(0.6))
                        HStack(spacing: 8) {
                            ForEach(PreviewMotion.allCases) { mode in
                                Button { scene.setMode(mode) } label: {
                                    Text(mode.title).font(.subheadline.weight(.semibold))
                                        .frame(maxWidth: .infinity).padding(.vertical, 14)
                                        .foregroundStyle(scene.mode == mode ? .white : Palette.ink)
                                        .background(scene.mode == mode ? Palette.tomato : Palette.cream,
                                                    in: RoundedRectangle(cornerRadius: 14))
                                }.accessibilityAddTraits(scene.mode == mode ? .isSelected : [])
                            }
                        }.disabled(!scene.ready)
                        Toggle("A busier restaurant", isOn: Binding(
                            get: { scene.actorCount == 6 },
                            set: { scene.setActorCount($0 ? 6 : 1) }
                        )).font(.subheadline).tint(Palette.tomato).disabled(!scene.ready)
                        if reduceMotion {
                            Text("Reduced motion is on. Characters stay in place.").font(.caption)
                        }
                    }.padding(20).background(.white, in: RoundedRectangle(cornerRadius: 24))

                    DisclosureGroup("Scene check", isExpanded: $showDiagnostics) {
                        VStack(alignment: .leading, spacing: 6) {
                            Text("\(scene.actorCount) character(s) · \(scene.fps) FPS · \(scene.meshCount) model parts")
                            Text("Loaded clips: \(scene.clipSummary)")
                            Text("Preview only. Campaign choices and saved progress come next.")
                            Button("Reload scene") { Task { await scene.reload() } }
                        }.font(.caption).padding(.top, 8)
                    }.font(.caption).tint(Palette.ink.opacity(0.6))
                }
                .padding(.horizontal, 22).padding(.top, 16).padding(.bottom, 24)
            }.scrollIndicators(.hidden)
        }
        .background(Palette.cream.ignoresSafeArea()).foregroundStyle(Palette.ink)
        .onChange(of: phase, initial: true) { _, newValue in scene.setActive(newValue == .active) }
        .onChange(of: reduceMotion, initial: true) { _, value in scene.setReducedMotion(value) }
    }
}
