import Foundation

@main struct ChoreographyChecks {
    static func main() {
        var seen = Set<ServiceStage>(), samples = 0
        for step in 0..<16000 {
            let time = Double(step) / 100
            let poses = (0..<2).map { ServiceChoreography.pose(guest: $0, seconds: time) }
            for (guest, pose) in poses.enumerated() {
                seen.insert(pose.stage)
                guard pose.visible else { continue }
                assert(pose.position.x > -1.95 && pose.position.x < 2.0)
                assert(pose.position.z > -1.05 && pose.position.z < 1.5)
                assert(pose.position.distance(to: ServiceChoreography.sam) > 0.42, "Guest intersects Sam")
                // Tables are 0.60 high; keep standing/walking feet and body clear of their footprints.
                if !pose.stage.seated {
                    for table in [FloorPoint(x: -0.6, z: -0.15), FloorPoint(x: 1.05, z: 0.15)] {
                        assert(pose.position.distance(to: table) > 0.60, "Table intersection")
                    }
                } else { assert(pose.position == ServiceChoreography.seats[guest]) }
                let later = ServiceChoreography.pose(guest: guest, seconds: time + 0.005)
                if pose.stage.walking && later.stage == pose.stage {
                    let speed = pose.position.distance(to: later.position) / 0.005
                    assert(speed <= ServiceChoreography.walkingSpeed + 0.002, "Teleport or excess speed")
                }
                assert(!pose.foodVisible || pose.stage.seated)
                samples += 1
            }
            if poses.allSatisfy(\.visible) { assert(poses[0].position.distance(to: poses[1].position) > 0.42, "Guest collision at \(time)") }
        }
        assert(seen == Set(ServiceStage.allCases))
        assert(ServiceChoreography.seats[0] != ServiceChoreography.seats[1])
        var clock = ServiceClock()
        clock.advance(0.05, active: true, paused: false, reducedMotion: false)
        let before = clock.seconds
        for _ in 0..<100 {
            clock.advance(1, active: false, paused: false, reducedMotion: false)
            clock.advance(1, active: true, paused: true, reducedMotion: false)
            clock.advance(1, active: true, paused: false, reducedMotion: true)
            clock.advance(.nan, active: true, paused: false, reducedMotion: false)
        }
        assert(clock.seconds == before)
        clock.advance(30, active: true, paused: false, reducedMotion: false)
        assert(abs(clock.seconds - before - 0.1) < 0.00001)
        print("PASS: \(samples) visible guest poses; all nine stages; route/table/actor clearance; seat ownership; speed bound; pause/background/Reduce Motion clock")
    }
}
