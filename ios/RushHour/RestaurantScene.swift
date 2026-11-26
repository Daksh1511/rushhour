import SwiftUI
import RealityKit
import Combine

enum PreviewMotion: String, CaseIterable, Identifiable {
    case idle, walk, sit
    var id: String { rawValue }
    var title: String { switch self { case .idle: "Idle"; case .walk: "Walk"; case .sit: "Sit" } }
}

enum RestaurantPresentation { case diagnostic, welcome, service, speaker }

@MainActor
final class RestaurantScene: ObservableObject {
    @Published private(set) var ready = false
    @Published private(set) var errorMessage: String?
    @Published private(set) var mode: PreviewMotion = .idle
    @Published private(set) var actorCount = 3
    @Published private(set) var userPaused = false
    @Published private(set) var fps = 0
    @Published private(set) var meshCount = 0
    @Published private(set) var clipSummary = "Loading"
    @Published private(set) var assetSummary = "Loading"

    @Published private(set) var serviceSummary = "Guests arrive, settle in, and enjoy their food."
    private var presentation: RestaurantPresentation = .diagnostic
    private var serviceClock = ServiceClock()
    private var servicePivots: [Entity] = []
    private var serviceMotions: [Int: PreviewMotion] = [:]
    private var servicePlayback: [Int: AnimationPlaybackController] = [:]
    private var meals: [Entity] = []
    private weak var view: ARView?
    private var root = AnchorEntity(world: .zero)
    private var actors = Entity()
    private var templates: [String: Entity] = [:]
    private var controllers: [AnimationPlaybackController] = []
    private var subscription: Cancellable?
    private var loading: Task<Void, Never>?
    private var isLoading = false
    private var active = true
    private var reducedMotion = false
    private var presentationPaused = false
    private var elapsed: Float = 0
    private var statsTime: Double = 0
    private var statsFrames = 0
    private var failNextLoad: Bool

    init(failFirstLoad: Bool = false) { failNextLoad = failFirstLoad }

    func attach(to view: ARView) {
        let previousLoad = loading
        previousLoad?.cancel()
        self.view = view
        view.environment.background = .color(UIColor(red: 0.94, green: 0.87, blue: 0.75, alpha: 1))
        loading = Task {
            await previousLoad?.value
            guard self.view === view else { return }
            await reload()
        }
    }

    func detach(from detachedView: ARView) {
        // SwiftUI can dismantle an older surface after its replacement has attached.
        guard view === detachedView else { return }

        loading?.cancel()
        subscription?.cancel()
        subscription = nil
        servicePlayback.values.forEach { $0.stop() }
        servicePlayback.removeAll()
        controllers.forEach { $0.stop() }
        controllers.removeAll()
        view?.scene.anchors.removeAll()
        templates.removeAll()
        actors = Entity()
        view = nil
    }

    func reload() async {
        guard let view, !isLoading else { return }
        isLoading = true
        defer { isLoading = false }
        ready = false
        errorMessage = nil
        subscription?.cancel()
        servicePlayback.values.forEach { $0.stop() }
        servicePlayback.removeAll()
        controllers.forEach { $0.stop() }
        controllers.removeAll()
        view.scene.anchors.removeAll()
        root = AnchorEntity(world: .zero)
        meals.removeAll()
        actors = Entity()
        elapsed = 0
        statsTime = 0
        statsFrames = 0
        do {
            if failNextLoad { failNextLoad = false; throw CocoaError(.fileReadUnknown) }
            if templates.isEmpty {
                for name in RestaurantAssets.requiredFiles {
                    try Task.checkCancellation()
                    guard let url = Bundle.main.url(forResource: name, withExtension: "usdz", subdirectory: "Models") else {
                        throw CocoaError(.fileNoSuchFile)
                    }
                    templates[name] = try await Entity(contentsOf: url)
                }
            }
            try Task.checkCancellation()
            for character in RestaurantCharacter.allCases {
                for motion in PreviewMotion.allCases {
                    let asset = character.asset(for: motion)
                    guard let entity = templates[asset], !entity.availableAnimations.isEmpty else {
                        throw SceneLoadError.missingAnimation(asset)
                    }
                }
            }
            createRoom()
            root.addChild(actors)
            view.scene.addAnchor(root)
            if presentation == .diagnostic { rebuildActors() } else { buildServiceActors() }
            clipSummary = "3 characters · idle ✓ · walk ✓ · sit ✓"
            assetSummary = "\(templates.count) models · 3 characters · 6 food props"
            subscription = view.scene.subscribe(to: SceneEvents.Update.self) { [weak self] event in
                self?.tick(event.deltaTime)
            }
            ready = true
            print("RUSHHOUR_SCENE_READY clips=idle,walk,sit actors=\(actorCount) parts=\(meshCount)")
        } catch is CancellationError {
            templates.removeAll()
            return
        } catch {
            templates.removeAll()
            errorMessage = error.localizedDescription
            print("RUSHHOUR_SCENE_ERROR \(error)")
        }
    }

    func setMode(_ mode: PreviewMotion) {
        guard self.mode != mode else { return }
        self.mode = mode
        if presentation == .diagnostic { rebuildActors() }
    }
    func setPresentation(_ value: RestaurantPresentation) {
        guard presentation != value else { return }
        presentation = value
        if ready { buildServiceActors() }
    }
    func setActorCount(_ count: Int) { actorCount = count == 6 ? 6 : 3; rebuildActors() }
    func togglePause() { userPaused.toggle(); updatePlayback() }
    func setActive(_ active: Bool) { self.active = active; updatePlayback() }
    func setPresentationPaused(_ value: Bool) { presentationPaused = value; updatePlayback() }
    func setReducedMotion(_ value: Bool) {
        guard reducedMotion != value else { return }
        reducedMotion = value
        if ready && presentation != .diagnostic { applyServicePose() }
        updatePlayback()
    }

    private func updatePlayback() {
        for (index, controller) in servicePlayback {
            if userPaused || !active || reducedMotion || presentationPaused || (presentation == .speaker && index != 0) {
                controller.pause()
            } else { controller.resume() }
        }
        for controller in controllers {
            if userPaused || !active || reducedMotion || presentationPaused { controller.pause() } else { controller.resume() }
        }
    }

    private func rebuildActors() {
        guard RestaurantCharacter.allCases.allSatisfy({ templates[$0.asset(for: mode)] != nil }) else { return }
        controllers.forEach { $0.stop() }
        controllers.removeAll()
        actors.children.removeAll()
        elapsed = 0
        for index in 0..<actorCount {
            let role = RestaurantCharacter.allCases[index % RestaurantCharacter.allCases.count]
            guard let template = templates[role.asset(for: mode)] else { continue }
            let pivot = Entity()
            pivot.name = role.rawValue + "-\(index)"
            let character = template.clone(recursive: true)
            normalize(character, height: 0.95)
            pivot.addChild(character)
            let row = index / 3
            let column = index % 3
            pivot.position = [Float(column-1) * 0.9, 0, 0.85 + Float(row) * 0.62]
            if mode == .sit {
                let chair = templates["chair"]!.clone(recursive: true)
                normalize(chair, height: 0.65)
                chair.position = [0, 0, -0.08]
                pivot.addChild(chair)
            }
            actors.addChild(pivot)
            for animation in character.availableAnimations {
                controllers.append(character.playAnimation(animation.repeat(), transitionDuration: 0.15))
            }
        }
        meshCount = countModels(root)
        updatePlayback()
        print("RUSHHOUR_ACTORS mode=\(mode.rawValue) count=\(actorCount) controllers=\(controllers.count)")
    }

    private func tick(_ delta: TimeInterval) {
        guard active else { return }
        statsTime += delta
        statsFrames += 1
        if statsTime >= 1 {
            fps = Int((Double(statsFrames) / statsTime).rounded())
            statsFrames = 0
            statsTime = 0
        }
        if presentation != .diagnostic {
            serviceClock.advance(delta, active: active && presentation == .service, paused: userPaused || presentationPaused, reducedMotion: reducedMotion)
            if presentation == .service && !userPaused && !presentationPaused && !reducedMotion { applyServicePose() }
            return
        }
        guard !userPaused, !reducedMotion, !presentationPaused, mode == .walk else { return }
        elapsed += Float(min(delta, 0.1))
        for (index, actor) in actors.children.enumerated() {
            let phase = (elapsed * 0.45 + Float(index) * 0.35).truncatingRemainder(dividingBy: 4)
            let forward = phase < 2
            let column = index % 3
            let row = index / 3
            let sway: Float = forward ? phase - 1 : 3 - phase
            // Separate short inspection lanes; full service routing belongs to T08.
            actor.position.x = Float(column - 1) * 0.95 + sway * 0.25
            actor.position.z = 0.95 + Float(row) * 0.65
            actor.orientation = simd_quatf(angle: forward ? .pi/2 : -.pi/2, axis: [0,1,0])
        }
    }

    private func buildServiceActors() {
        guard templates["sam-idle"] != nil else { return }
        controllers.forEach { $0.stop() }; controllers.removeAll()
        servicePlayback.values.forEach { $0.stop() }; servicePlayback.removeAll()
        actors.children.removeAll(); servicePivots.removeAll(); serviceMotions.removeAll()
        for role in RestaurantCharacter.allCases {
            let pivot = Entity(); pivot.name = role.rawValue
            servicePivots.append(pivot); actors.addChild(pivot)
        }
        applyServicePose()
        meshCount = countModels(root)
    }

    private func setServiceMotion(_ motion: PreviewMotion, actor index: Int) {
        guard serviceMotions[index] != motion else { return }
        let role = RestaurantCharacter.allCases[index]
        guard let template = templates[role.asset(for: motion)], let reference = templates[role.asset(for: .idle)] else { return }
        servicePlayback[index]?.stop(); servicePlayback[index] = nil
        let pivot = servicePivots[index]; pivot.children.removeAll()
        let character = template.clone(recursive: true)
        // Same bind-space scale and ground offset for every clip; never resize a seated pose.
        let bounds = reference.visualBounds(relativeTo: reference)
        let scale = Float(0.95) / max(bounds.extents.y, 0.001)
        character.scale = SIMD3(repeating: scale)
        character.position = [-bounds.center.x * scale, -bounds.min.y * scale, -bounds.center.z * scale]
        pivot.addChild(character)
        if let animation = character.availableAnimations.first {
            let playback = character.playAnimation(animation.repeat(), transitionDuration: 0.15)
            playback.speed = motion == .walk ? ServiceChoreography.walkingSpeed / 0.45 : 1
            servicePlayback[index] = playback
        }
        serviceMotions[index] = motion
        updatePlayback()
    }

    private func applyServicePose() {
        guard servicePivots.count == 3 else { return }
        setServiceMotion(.idle, actor: 0)
        let sam = presentation == .speaker ? FloorPoint(x: 0.15, z: 0.95) : ServiceChoreography.sam
        servicePivots[0].position = [sam.x, 0, sam.z]
        servicePivots[0].orientation = simd_quatf(angle: presentation == .speaker ? 0.35 : 0, axis: [0,1,0])
        var captions: [String] = []
        for guest in 0..<2 {
            let pose = presentation == .service && !reducedMotion
                ? ServiceChoreography.pose(guest: guest, seconds: serviceClock.seconds)
                : ServiceChoreography.tableau(guest: guest)
            let index = guest + 1, pivot = servicePivots[guest + 1]
            pivot.isEnabled = pose.visible
            setServiceMotion(pose.stage.walking ? .walk : pose.stage.seated ? .sit : .idle, actor: index)
            pivot.position = [pose.position.x, 0, pose.position.z]
            pivot.orientation = simd_quatf(angle: pose.heading, axis: [0,1,0]) * simd_quatf(angle: pose.reactionTilt, axis: [1,0,0])
            if meals.indices.contains(guest) { meals[guest].isEnabled = pose.foodVisible }
            captions.append("Guest \(guest + 1): \(pose.stage.caption.lowercased())")
        }
        let summary = reducedMotion ? "Guests are seated. Sam is at pickup. Movement is off." : captions.joined(separator: " · ")
        if serviceSummary != summary { serviceSummary = summary }
    }

    private func createRoom() {
        let camera = PerspectiveCamera()
        camera.camera.fieldOfViewInDegrees = 35
        if presentation == .speaker {
            camera.look(at: [0.15, 0.55, 0.7], from: [2.3, 2.3, 4.3], relativeTo: nil)
        } else { camera.look(at: [0, 0.3, 0], from: [4.8, 6.2, 8.4], relativeTo: nil) }
        root.addChild(camera)
        let light = DirectionalLight()
        light.light.intensity = 1400
        light.look(at: .zero, from: [2, 6, 4], relativeTo: nil)
        root.addChild(light)
        let fill = PointLight()
        fill.light.intensity = 400
        fill.position = [-2, 3, 2]
        root.addChild(fill)
        let cream = UIColor(red: 0.93, green: 0.86, blue: 0.73, alpha: 1)
        let red = UIColor(red: 0.64, green: 0.18, blue: 0.12, alpha: 1)
        let sage = UIColor(red: 0.32, green: 0.43, blue: 0.32, alpha: 1)
        let wood = UIColor(red: 0.48, green: 0.31, blue: 0.20, alpha: 1)
        box(size: [4.5, 0.15, 4], position: [0,-0.08,0], color: wood)
        // Original project geometry: tiled floor, window, door, menu and pickup ledge.
        for row in 0..<8 {
            for column in 0..<9 {
                let tint = (row + column).isMultiple(of: 2) ? cream : UIColor(red: 0.79, green: 0.72, blue: 0.60, alpha: 1)
                box(size: [0.495, 0.015, 0.495], position: [-2 + Float(column)*0.5, 0.005, -1.75 + Float(row)*0.5], color: tint)
            }
        }
        box(size: [4.5, 1.5, 0.12], position: [0,0.75,-2], color: cream)
        box(size: [0.12, 1.5, 4], position: [-2.25,0.75,0], color: cream)
        box(size: [4.5,0.38,0.04], position: [0,0.2,-1.92], color: sage)
        box(size: [0.04,0.38,4], position: [-2.17,0.2,0], color: sage)
        // Entrance is left/front; walking area remains clear between door and pickup.
        box(size: [0.06,1.23,0.74], position: [-2.14,0.63,0.95], color: wood)
        box(size: [0.07,0.62,0.56], position: [-2.09,0.83,0.95], color: UIColor(red: 0.60, green: 0.76, blue: 0.73, alpha: 1))
        box(size: [0.13,0.05,0.05], position: [-2.02,0.5,0.67], color: cream)
        box(size: [0.95,0.02,0.68], position: [-1.55,0.025,0.95], color: red)
        box(size: [0.07,0.70,1.12], position: [-2.14,1.02,-0.65], color: wood)
        box(size: [0.08,0.58,1.0], position: [-2.09,1.02,-0.65], color: UIColor(red: 0.60, green: 0.76, blue: 0.73, alpha: 1))
        box(size: [0.09,0.60,0.035], position: [-2.03,1.02,-0.65], color: cream)
        box(size: [0.09,0.035,1.0], position: [-2.03,1.02,-0.65], color: cream)
        // Back-of-house counter and striped awning establish the restaurant silhouette.
        place("counter", height: 0.70, at: [0.50,0,-1.5])
        place("counter", height: 0.70, at: [1.23,0,-1.5])
        for index in 0..<8 {
            box(size: [0.24,0.07,0.55], position: [0.04 + Float(index)*0.24,1.45,-1.72], color: index.isMultiple(of: 2) ? red : cream)
        }
        box(size: [1.9,0.16,0.05], position: [0.88,1.36,-1.43], color: red)
        box(size: [0.75,0.52,0.04], position: [-1.1,1.0,-1.91], color: wood)
        box(size: [0.65,0.42,0.05], position: [-1.1,1.0,-1.87], color: sage)
        for line in 0..<3 {
            box(size: [0.42 - Float(line)*0.05,0.018,0.012], position: [-1.1,1.1 - Float(line)*0.09,-1.83], color: cream)
        }
        place("table", height: 0.60, at: [-0.6,0,-0.15])
        place("table", height: 0.60, at: [1.05,0,0.15])
        place("chair", height: 0.75, at: [-0.6,0,-0.83])
        place("chair", height: 0.75, at: [1.05,0,-0.48])
        place("plant", height: 0.83, at: [-1.8,0,-1.6])
        box(size: [0.30,0.035,0.24], position: [-0.6,0.61,-0.15], color: red)
        box(size: [0.30,0.035,0.24], position: [1.05,0.61,0.15], color: red)
        // Food uses width-normalized footprints so thin plates keep sensible proportions.
        let firstMeal = Entity(); root.addChild(firstMeal); meals.append(firstMeal)
        let secondMeal = Entity(); root.addChild(secondMeal); meals.append(secondMeal)
        let burgerPlate = placeProp("plate", width: 0.42, at: [-0.6,0.63,-0.15], parent: firstMeal)
        placeProp("burger", width: 0.25, at: [-0.6,burgerPlate + 0.003,-0.15], parent: firstMeal)
        placeProp("fries", width: 0.17, at: [-0.28,0.61,-0.24], parent: firstMeal)
        let pizzaPlate = placeProp("plate", width: 0.46, at: [1.05,0.63,0.15], parent: secondMeal)
        placeProp("pizza", width: 0.36, at: [1.05,pizzaPlate + 0.003,0.15], parent: secondMeal)
        placeProp("frappe", width: 0.14, at: [1.35,0.61,0.04], parent: secondMeal)
        placeProp("bag", width: 0.25, at: [0.50,0.70,-1.5])

    }

    private func normalize(_ entity: Entity, height: Float) {
        let bounds = entity.visualBounds(relativeTo: entity)
        let scale = height / max(bounds.extents.y, 0.001)
        entity.scale = SIMD3(repeating: scale)
        entity.position = [-bounds.center.x * scale, -bounds.min.y * scale, -bounds.center.z * scale]
    }

    private func place(_ name: String, height: Float, at position: SIMD3<Float>) {
        guard let source = templates[name] else { return }
        let instance = source.clone(recursive: true)
        normalize(instance, height: height)
        instance.position += position
        root.addChild(instance)
    }

    @discardableResult
    private func placeProp(_ name: String, width: Float, at position: SIMD3<Float>, parent: Entity? = nil) -> Float {
        guard let source = templates[name] else { return position.y }
        let instance = source.clone(recursive: true)
        let bounds = instance.visualBounds(relativeTo: instance)
        let scale = width / max(max(bounds.extents.x, bounds.extents.z), 0.001)
        instance.scale = SIMD3(repeating: scale)
        instance.position = position + [-bounds.center.x * scale, -bounds.min.y * scale, -bounds.center.z * scale]
        (parent ?? root).addChild(instance)
        return position.y + bounds.extents.y * scale
    }

    private func box(size: SIMD3<Float>, position: SIMD3<Float>, color: UIColor) {
        let entity = ModelEntity(mesh: .generateBox(size: size), materials: [SimpleMaterial(color: color, roughness: 0.9, isMetallic: false)])
        entity.position = position
        root.addChild(entity)
    }

    private func countModels(_ entity: Entity) -> Int {
        (entity.components[ModelComponent.self] == nil ? 0 : 1) + entity.children.reduce(0) { $0 + countModels($1) }
    }
}

private enum SceneLoadError: LocalizedError {
    case missingAnimation(String)
    var errorDescription: String? { switch self { case .missingAnimation(let name): "The \(name) animation is missing from the bundled model." } }
}

struct RestaurantSceneView: UIViewRepresentable {
    let controller: RestaurantScene
    func makeUIView(context: Context) -> ARView {
        let view = ARView(frame: .zero, cameraMode: .nonAR, automaticallyConfigureSession: false)
        controller.attach(to: view)
        return view
    }
    func updateUIView(_ uiView: ARView, context: Context) { }
    static func dismantleUIView(_ uiView: ARView, coordinator: RestaurantScene) { coordinator.detach(from: uiView) }
    func makeCoordinator() -> RestaurantScene { controller }
}
