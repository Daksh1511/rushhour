import Foundation

@main struct EngineChecks {
    static func main() throws {
        let engine = ScriptedEngine()
        StoryChecks.validateCatalog()
        var assertions = 0
        func check(_ value: Bool, _ message: String) { assertions += 1; precondition(value, message) }
        func error<T>(_ result: EngineResult<T>, _ code: EngineErrorCode) {
            if case .failure(let e) = result { check(e.code == code, "Expected \(code), got \(e)") } else { preconditionFailure("Expected error \(code)") }
        }
        func roundTrip(_ s: CampaignState) throws {
            let json = try engine.serialize(state: s, history: [], savedAtIso: "2026-11-24T00:00:00Z")
            check(try engine.deserialize(json: json).get().state == s, "Save changed campaign")
        }
        func play(_ bits: Int, seed: UInt32? = nil, situation: SituationInfo? = nil) throws -> CampaignState {
            var setup = ScriptedEngine.defaultSetup; setup.seed = seed
            if let situation { setup.situationId = situation.id; setup.challenge = situation.challenge }
            var s = try engine.createCampaign(setup: setup).get()
            for month in 0..<4 {
                try roundTrip(s)
                StoryChecks.validateChapter(s)
                s = try engine.beginPlanning(state: s).get(); try roundTrip(s)
                s = try engine.submitMonthlyPlan(state: s, plan: bits & (1 << (month * 2)) == 0 ? ScriptedEngine.pickup : ScriptedEngine.floor).get(); try roundTrip(s)
                let before = s
                error(engine.resolveChoice(state: s, eventId: "wrong", choiceId: "wrong"), .wrongPhase)
                error(engine.applyAdjustment(state: s, adjustmentId: "extra"), .unknownAdjustment)
                check(s == before, "Invalid calls mutated state")
                let daily = try engine.advance(state: s, until: "next_day").get()
                check(daily.stoppedBecause == "day_done", "Expected day stop"); try roundTrip(daily.state)
                let viaDay = try engine.advance(state: daily.state, until: "next_week").get().state
                s = try engine.advance(state: s, until: "next_stop").get().state
                check(s == viaDay, "Advance cadence changed outcome"); try roundTrip(s)
                let pending = s.pendingDecision!
                StoryChecks.validateDecision(s)
                error(engine.resolveChoice(state: s, eventId: "stale", choiceId: "help_pickup"), .unknownChoice)
                error(engine.resolveChoice(state: s, eventId: pending.eventId, choiceId: "missing"), .unknownChoice)
                error(engine.advance(state: s, until: "next_stop"), .wrongPhase)
                s = try engine.resolveChoice(state: s, eventId: pending.eventId, choiceId: bits & (1 << (month * 2 + 1)) == 0 ? "help_pickup" : "keep_stations").get(); try roundTrip(s)
                error(engine.resolveChoice(state: s, eventId: pending.eventId, choiceId: "help_pickup"), .wrongPhase)
                s = try engine.advance(state: s, until: "next_stop").get().state; try roundTrip(s)
                StoryChecks.validateReview(s)
                if month < 3 { s = try engine.continueToNextMonth(state: s).get() }
            }
            check(s.phase == "complete" && s.decisionHistory.count == 4 && s.monthReviews.count == 4, "Incomplete season")
            return s
        }
        // Golden answers are fixed product fixtures, not computed from implementation tables.
        for (bits, profit, reviews, supported) in [(0,480,4.4,true), (255,640,4.0,false), (204,560,4.0,true)] {
            let a = try play(bits), b = try play(bits)
            StoryChecks.reviewTranscript(a, bits: bits)
            check(a == b, "Replay is nondeterministic")
            let result = try engine.getSeasonResult(state: a).get()
            check(result.final.profitSeason == profit && result.final.cash == 5000 + profit && result.final.reviews == reviews && result.goalOutcome.achieved == supported, "Golden result mismatch \(bits)")
            check(try play(bits, seed: 42).metrics == a.metrics, "Seed changed authored outcome")
            var cosmetic = a.setup; cosmetic.skin = "food_truck"
            check(try engine.createCampaign(setup: cosmetic).get().metrics == ScriptedEngine.initial, "Skin affected rules")
            let fresh = try engine.restart(state: a, mode: "retry_season").get()
            check(fresh.runNumber == 2 && fresh.phase == "forecast" && fresh.decisionHistory.isEmpty, "Restart failed")
            error(engine.restart(state: a, mode: "new_version"), .invalidSetup)
            let summary = try engine.summarizeRun(state: a, savedAtIso: nil).get()
            var extra = a
            if case .object(var data) = extra.internal { data["teammate-extension"] = .object(["nested": .array([.null, .bool(true), .number(7), .string("retain")])]); extra.internal = .object(data) }
            let json = try engine.serialize(state: extra, history: [summary], savedAtIso: "2026-11-24T00:00:00Z")
            let restored = try engine.deserialize(json: json).get()
            check(restored.state == extra && restored.history == [summary], "Opaque data/history lost")
            var corrupt = a; corrupt.metrics.cash += 1
            error(engine.deserialize(json: try engine.serialize(state: corrupt, history: [], savedAtIso: "fixture")), .corruptSave)
            error(engine.deserialize(json: json.replacingOccurrences(of: "scripted-swift-1", with: "future-engine")), .unsupportedVersion)
            error(engine.deserialize(json: json.replacingOccurrences(of: SeasonStory.version, with: "adapter-fixtures-1")), .unsupportedVersion)
        }
        // Every combination of eight binary plan/decision points must terminate and round-trip.
        for path in 0..<256 { _ = try play(path) }
        let catalog = engine.getCatalog()
        check(catalog.situations.count == 15 && Set(catalog.situations.map(\.id)).count == 15, "Expected the original 15 unique situations")
        for situation in catalog.situations {
            var setup = ScriptedEngine.defaultSetup
            setup.situationId = situation.id; setup.challenge = situation.challenge
            let state = try engine.createCampaign(setup: setup).get()
            check(state.setup.situationId == situation.id && state.metrics == ScriptedEngine.initial, "Situation selection or shared fixture changed")
            try roundTrip(state)
            let first = try play(0, situation: situation), repeated = try play(0, situation: situation)
            check(first == repeated && first.metrics.cash == 5480 && first.decisionHistory.count == 4, "Situation replay changed shared outcome")
            var mismatched = setup; mismatched.challenge = "not-the-situation-category"
            error(engine.createCampaign(setup: mismatched), .invalidSetup)
        }
        let complete = try play(204)
        for (index, month) in ScriptedEngine.months.prefix(3).enumerated() {
            let rewind = try engine.restartMonth(state: complete, month: month).get()
            check(rewind.phase == "forecast" && rewind.month == month, "Wrong restart point")
            check(rewind.monthReviews == Array(complete.monthReviews.prefix(index)), "Earlier reviews changed")
            check(rewind.decisionHistory == Array(complete.decisionHistory.prefix(index)), "Earlier decisions changed")
            try roundTrip(rewind)
        }
        error(engine.restartMonth(state: complete, month: "jan"), .wrongPhase)
        error(engine.restartMonth(state: complete, month: "bogus"), .wrongPhase)
        let initial = try engine.createCampaign(setup: ScriptedEngine.defaultSetup).get()
        error(engine.getSeasonResult(state: initial), .wrongPhase)
        error(engine.continueToNextMonth(state: initial), .wrongPhase)
        error(engine.deserialize(json: "{}"), .corruptSave)
        var unsupported = ScriptedEngine.defaultSetup; unsupported.goal = "cash_stability"
        error(engine.createCampaign(setup: unsupported), .invalidSetup)
        unsupported.contractVersion = "future"; error(engine.createCampaign(setup: unsupported), .unsupportedVersion)
        var invalid = ScriptedEngine.pickup; invalid.cashReserve = 999999
        let planning = try engine.beginPlanning(state: initial).get()
        error(engine.submitMonthlyPlan(state: planning, plan: invalid), .invalidPlan)
        check(planning.plan == nil && planning.phase == "planning", "Invalid plan mutated input")
        var forged = try engine.submitMonthlyPlan(state: planning, plan: ScriptedEngine.pickup).get()
        forged.metrics.cash = Int.max
        error(engine.advance(state: forged, until: "next_stop"), .corruptSave)
        let firstSave = try engine.serialize(state: initial, history: [], savedAtIso: "fixed")
        let secondSave = try engine.serialize(state: initial, history: [], savedAtIso: "fixed")
        check(firstSave == secondSave, "Canonical serialization changed")
        print("PASS: \(assertions) assertions; 3 golden replays; 256 complete fixture paths; every phase save/resume; errors, restart, seed independence and opaque JSON preservation.")
    }
}
