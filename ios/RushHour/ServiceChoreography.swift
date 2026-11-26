import Foundation

/// Decorative service only. This file has no engine, money, choice or wall-clock dependency.
enum ServiceStage: String, CaseIterable {
    case arrive, wait, walkToSeat, sit, receiveFood, react, dine, exit, away
    var caption: String {
        switch self {
        case .arrive: "Arriving"
        case .wait: "Waiting to be seated"
        case .walkToSeat: "Walking to the table"
        case .sit: "Settling into a seat"
        case .receiveFood: "Food is served"
        case .react: "Enjoying the first bite"
        case .dine: "Dining"
        case .exit: "Heading home"
        case .away: "A table is ready"
        }
    }
    var seated: Bool { [.sit, .receiveFood, .react, .dine].contains(self) }
    var walking: Bool { [.arrive, .walkToSeat, .exit].contains(self) }
}

struct FloorPoint: Equatable {
    let x: Float
    let z: Float
    func distance(to other: Self) -> Float { hypot(other.x - x, other.z - z) }
}

struct GuestPose {
    let stage: ServiceStage
    let position: FloorPoint
    let heading: Float
    let foodVisible: Bool
    let reactionTilt: Float
    var visible: Bool { stage != .away }
}

struct ServiceClock {
    private(set) var seconds: Double = 0
    mutating func advance(_ delta: Double, active: Bool, paused: Bool, reducedMotion: Bool) {
        guard active, !paused, !reducedMotion, delta.isFinite, delta > 0 else { return }
        seconds = (seconds + min(delta, 0.1)).truncatingRemainder(dividingBy: ServiceChoreography.cycle)
    }
}

enum ServiceChoreography {
    static let cycle: Double = 80
    static let walkingSpeed: Float = 0.45 // scene units/second, matched to the retained walk cycle
    static let entrance = FloorPoint(x: -1.72, z: 0.95)
    static let waiting = FloorPoint(x: -1.45, z: 1.2)
    static let seats = [FloorPoint(x: -0.6, z: -0.83), FloorPoint(x: 1.05, z: -0.48)]
    static let sam = FloorPoint(x: 0.35, z: -0.82)
    static let offsets: [Double] = [0, 14]

    static func route(for guest: Int) -> [FloorPoint] {
        guest == 0 ? [waiting, FloorPoint(x: -1.45, z: -0.83), seats[0]]
            : [waiting, FloorPoint(x: 1.8, z: 1.2), FloorPoint(x: 1.8, z: -0.48), seats[1]]
    }
    static func length(_ points: [FloorPoint]) -> Float {
        zip(points, points.dropFirst()).reduce(0) { $0 + $1.0.distance(to: $1.1) }
    }
    static func travel(_ points: [FloorPoint], seconds: Double) -> (FloorPoint, Float) {
        var remaining = max(0, Float(seconds)) * walkingSpeed
        for (from, to) in zip(points, points.dropFirst()) {
            let distance = from.distance(to: to)
            guard distance > 0 else { continue }
            if remaining <= distance {
                let fraction = remaining / distance
                return (FloorPoint(x: from.x + (to.x - from.x) * fraction, z: from.z + (to.z - from.z) * fraction), atan2(to.x - from.x, to.z - from.z))
            }
            remaining -= distance
        }
        let from = points[points.count - 2], to = points.last!
        return (to, atan2(to.x - from.x, to.z - from.z))
    }
    static func tableau(guest: Int) -> GuestPose {
        GuestPose(stage: .dine, position: seats[guest], heading: 0, foodVisible: true, reactionTilt: 0)
    }
    static func pose(guest: Int, seconds: Double) -> GuestPose {
        precondition((0..<2).contains(guest))
        let local = (max(0, seconds) + cycle - offsets[guest]).truncatingRemainder(dividingBy: cycle)
        let arrival = [entrance, waiting]
        let toSeat = route(for: guest)
        let leaving = Array(toSeat.reversed()) + [entrance]
        let phases: [(ServiceStage, Double)] = [
            (.arrive, Double(length(arrival) / walkingSpeed)), (.wait, 2),
            (.walkToSeat, Double(length(toSeat) / walkingSpeed)), (.sit, 2),
            (.receiveFood, 4), (.react, 2), (.dine, 16),
            (.exit, Double(length(leaving) / walkingSpeed))
        ]
        var time = local
        for (stage, duration) in phases {
            if time < duration {
                let position: FloorPoint, heading: Float
                if stage.walking {
                    (position, heading) = travel(stage == .arrive ? arrival : stage == .exit ? leaving : toSeat, seconds: time)
                } else { position = stage == .wait ? waiting : seats[guest]; heading = 0 }
                return GuestPose(stage: stage, position: position, heading: heading,
                    foodVisible: [.receiveFood, .react, .dine].contains(stage),
                    reactionTilt: stage == .react ? Float(sin(time * .pi * 2)) * 0.045 : 0)
            }
            time -= duration
        }
        return GuestPose(stage: .away, position: entrance, heading: 0, foodVisible: false, reactionTilt: 0)
    }
}
