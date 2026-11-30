import Foundation

@main struct PersistenceChecks {
    static let engine = ScriptedEngine()
    @MainActor static func main() async throws {
        if CommandLine.arguments.count == 4, CommandLine.arguments[1] == "--crash" {
            let directory = URL(fileURLWithPath: CommandLine.arguments[2])
            let point = SaveBoundary(rawValue: CommandLine.arguments[3])!
            let store = LocalSaveStore(directory: directory, boundary: { if $0 == point { exit(91) } })
            let files = try await store.load(); try await store.authorize(validatedPrimary: files.primary)
            try await store.commit(Data("{\"checkpoint\":\"new\"}".utf8)); exit(92)
        }
        let root = FileManager.default.temporaryDirectory.appendingPathComponent("rushhour-persistence-\(UUID().uuidString)")
        try FileManager.default.createDirectory(at: root, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: root) }
        var checks = 0
        func check(_ condition: Bool, _ message: String) { precondition(condition, message); checks += 1 }
        func folder(_ name: String) -> URL { root.appendingPathComponent(name) }
        func makeModel(_ directory: URL) -> AppModel {
            AppModel(source: PreviewCampaignDataSource(), engine: engine, store: LocalSaveStore(directory: directory))
        }
        // Every campaign transition and both selections survive destruction/recreation of the model/store.
        let directory = folder("campaign")
        var model = makeModel(directory); await model.load()
        func roundTrip() async throws {
            await model.waitForSave()
            check(model.saveIssue == nil, "save failed at \(model.path): \(String(describing: model.saveIssue))")
            let state = model.campaign, path = model.path, plan = model.selectedPlanID, choice = model.selectedChoiceID
            model = makeModel(directory); await model.load()
            check(model.saveIssue == nil && model.campaign == state && model.path == path, "restore state/path")
            check(model.selectedPlanID == plan && model.selectedChoiceID == choice, "restore selections")
        }
        model.restaurantMovement = false; try await roundTrip(); check(!model.restaurantMovement, "preference persisted")
        var results: [SeasonResult] = []
        for run in 0..<2 {
            model.newSeason(); try await roundTrip()
            for month in ScriptedEngine.months {
                model.open(.forecast); try await roundTrip()
                model.open(.planning); try await roundTrip()
                model.selectPlan("support_pickup"); try await roundTrip()
                model.open(.service); try await roundTrip()
                model.path.removeLast(); try await roundTrip(); check(model.campaign?.phase == "planning", "saved Back checkpoint")
                model.open(.service); try await roundTrip()
                model.open(.decision); try await roundTrip()
                check(model.campaign?.pendingDecision != nil, "unanswered decision restored")
                model.selectChoice("help_pickup"); try await roundTrip()
                model.open(.feedback); try await roundTrip()
                let accepted = model.campaign
                model.open(.feedback); await model.waitForSave()
                check(model.campaign == accepted, "duplicate answer ignored after relaunch")
                model.open(.review); try await roundTrip()
                if month != "jan" { model.open(.scenario); try await roundTrip() }
            }
            model.open(.results); try await roundTrip()
            results.append(model.seasonResult!)
            check(model.history.count == run + 1 && model.history.last?.result.final.cash == 5480, "archive before reset")
        }
        check(results[0] == results[1], "same answers give identical results")
        check(Set(model.history.map(\.id)).count == 2, "identical runs have distinct history identities")
        model.newSeason(); try await roundTrip(); check(model.history.count == 2, "new season retains history")
        model.returnHome(); try await roundTrip(); model.startPreview(); try await roundTrip()

        // A different situation and earlier-month restart must survive a real file round trip.
        let rewindDir = folder("restart-month")
        var rewinder = makeModel(rewindDir); await rewinder.load()
        rewinder.selectedSituationID = "sup_unreliable"; rewinder.newSeason(); await rewinder.waitForSave()
        for index in 0..<3 {
            rewinder.open(.forecast); await rewinder.waitForSave()
            rewinder.open(.planning); await rewinder.waitForSave()
            rewinder.selectPlan(index == 0 ? "steady_floor" : "support_pickup"); await rewinder.waitForSave()
            rewinder.open(.service); await rewinder.waitForSave()
            rewinder.open(.decision); await rewinder.waitForSave()
            rewinder.selectChoice(index == 0 ? "keep_stations" : "help_pickup"); await rewinder.waitForSave()
            rewinder.open(.feedback); await rewinder.waitForSave()
            rewinder.open(.review); await rewinder.waitForSave()
            rewinder.open(.scenario); await rewinder.waitForSave()
        }
        let beforeRewind = rewinder.campaign!
        rewinder.restartEarlierMonth("nov"); await rewinder.waitForSave()
        check(rewinder.saveIssue == nil && rewinder.campaign?.month == "nov", "restart saved")
        check(rewinder.campaign?.monthReviews == Array(beforeRewind.monthReviews.prefix(1)), "kept only earlier review")
        check(rewinder.campaign?.decisionHistory == Array(beforeRewind.decisionHistory.prefix(1)), "kept only earlier choice")
        let expectedRewind = rewinder.campaign
        rewinder = makeModel(rewindDir); await rewinder.load()
        check(rewinder.saveIssue == nil && rewinder.campaign == expectedRewind && rewinder.path == [.scenario], "restart survives relaunch")
        check(rewinder.selectedSituationID == "sup_unreliable", "selected situation survives relaunch")
        rewinder.open(.forecast); await rewinder.waitForSave()
        rewinder.open(.planning); await rewinder.waitForSave()
        rewinder.selectPlan("steady_floor"); await rewinder.waitForSave()
        rewinder.open(.service); await rewinder.waitForSave()
        rewinder.open(.decision); await rewinder.waitForSave()
        rewinder.selectChoice("keep_stations"); await rewinder.waitForSave()
        rewinder.open(.feedback); await rewinder.waitForSave()
        rewinder.open(.review); await rewinder.waitForSave()
        check(rewinder.saveIssue == nil && rewinder.campaign?.decisionHistory.count == 2, "new choice committed once")
        check(rewinder.campaign?.decisionHistory.last?.choiceId == "keep_stations", "restarted month uses replacement choice")

        // Recovery never overwrites corrupt/future data silently; original bytes are retained.
        let current = directory.appendingPathComponent("current.json"), backup = directory.appendingPathComponent("backup.json")
        let backupData = try Data(contentsOf: backup)
        let broken = Data("{broken".utf8); try broken.write(to: current)
        model = makeModel(directory); await model.load()
        check(model.saveIssue == .invalid && model.canRestoreBackup, "corrupt save offers valid backup")
        check(try Data(contentsOf: current) == broken, "corrupt bytes preserved before recovery")
        await model.restoreBackup()
        check(try model.saveIssue == nil && Data(contentsOf: current) == backupData, "backup restored")
        let copies = try FileManager.default.contentsOfDirectory(at: directory, includingPropertiesForKeys: nil).filter { $0.lastPathComponent.hasPrefix("recovered-original-") }
        check(try copies.count == 1 && Data(contentsOf: copies[0]) == broken, "original preserved during recovery")
        var archive = try LocalArchive.decode(backupData); archive.schemaVersion = 99
        let future = try archive.encoded(); try future.write(to: current)
        model = makeModel(directory); await model.load()
        check(model.saveIssue == .unsupported && !model.canRestoreBackup, "future version not downgraded to backup")
        model.playWithoutSaving(); model.newSeason(); await model.waitForSave()
        check(try Data(contentsOf: current) == future, "unsaved guest play leaves future data untouched")
        archive.schemaVersion = 1; archive.session?.resumeRoute = "results"
        try archive.encoded().write(to: current)
        model = makeModel(directory); await model.load(); check(model.saveIssue == .invalid, "wrong route rejected as invalid state")
        let unavailable = folder("not-a-directory"); try Data("x".utf8).write(to: unavailable)
        model = makeModel(unavailable); await model.load(); check(model.saveIssue == .unavailable, "storage failure distinct from invalid state")

        // A confirmed situation change replaces only the active season and survives relaunch.
        let switchDir = folder("change-situation")
        var switcher = makeModel(switchDir); await switcher.load()
        switcher.newSeason(); await switcher.waitForSave()
        switcher.open(.forecast); await switcher.waitForSave()
        switcher.open(.planning); await switcher.waitForSave()
        switcher.selectPlan("support_pickup"); await switcher.waitForSave()
        let priorState = switcher.campaign
        switcher.changeSituation("unknown"); await switcher.waitForSave()
        check(switcher.campaign == priorState && switcher.selectedSituationID == "sta_weekend", "invalid situation leaves current season intact")
        switcher.changeSituation("sup_unreliable"); await switcher.waitForSave()
        check(switcher.saveIssue == nil && switcher.campaign?.setup.situationId == "sup_unreliable", "changed situation saved")
        check(switcher.campaign?.month == "oct" && switcher.campaign?.decisionHistory.isEmpty == true && switcher.selectedPlanID == nil, "changed situation starts a fresh October")
        let switchedState = switcher.campaign
        switcher = makeModel(switchDir); await switcher.load()
        check(switcher.saveIssue == nil && switcher.campaign == switchedState && switcher.path == [.scenario], "changed situation survives relaunch")

        // Rewinding a completed season keeps the archived run and creates a distinct new session.
        let completeDir = folder("completed-rewind")
        var completed = makeModel(completeDir); await completed.load(); completed.newSeason(); await completed.waitForSave()
        for index in 0..<4 {
            completed.open(.forecast); await completed.waitForSave()
            completed.open(.planning); await completed.waitForSave()
            completed.selectPlan("support_pickup"); await completed.waitForSave()
            completed.open(.service); await completed.waitForSave()
            completed.open(.decision); await completed.waitForSave()
            completed.selectChoice("help_pickup"); await completed.waitForSave()
            completed.open(.feedback); await completed.waitForSave()
            completed.open(.review); await completed.waitForSave()
            if index < 3 { completed.open(.scenario); await completed.waitForSave() }
        }
        check(completed.history.count == 1 && completed.campaign?.phase == "complete", "completed season archived")
        let archivedResult = completed.history[0]
        let chooseDir = folder("choose-another-situation")
        try FileManager.default.copyItem(at: completeDir, to: chooseDir)
        var chooser = makeModel(chooseDir); await chooser.load()
        chooser.changeSituation("sta_turnover"); await chooser.waitForSave()
        check(chooser.saveIssue == nil && chooser.campaign?.setup.situationId == "sta_turnover" && chooser.history == [archivedResult], "changing completed season keeps history")
        chooser = makeModel(chooseDir); await chooser.load()
        check(chooser.campaign?.setup.situationId == "sta_turnover" && chooser.history == [archivedResult], "changed completed season survives relaunch")
        // Reload the completed fixture to retain existing choose-another coverage.
        let chooser2Dir = folder("choose-another-situation-original")
        try FileManager.default.copyItem(at: completeDir, to: chooser2Dir)
        chooser = makeModel(chooser2Dir); await chooser.load()
        chooser.chooseAnotherSituation(); await chooser.waitForSave()
        check(chooser.saveIssue == nil && chooser.campaign == nil && chooser.history == [archivedResult], "choose another preserves history")
        chooser.selectedSituationID = "sta_turnover"; chooser.newSeason(); await chooser.waitForSave()
        let chosenState = chooser.campaign
        chooser = makeModel(chooser2Dir); await chooser.load()
        check(chooser.saveIssue == nil && chooser.campaign == chosenState && chooser.selectedSituationID == "sta_turnover", "new situation survives relaunch")
        check(chooser.history == [archivedResult], "new situation does not erase completed history")
        completed.restartEarlierMonth("dec"); await completed.waitForSave()
        check(completed.saveIssue == nil && completed.campaign?.month == "dec", "completed run can be rewound")
        completed = makeModel(completeDir); await completed.load()
        check(completed.saveIssue == nil && completed.history == [archivedResult] && completed.campaign?.month == "dec", "archived run and replay branch survive relaunch")

        // Corrupt backups are preserved separately before a healthy primary can rotate over them.
        let backupFolder = folder("bad-backup")
        var healthy = makeModel(backupFolder); await healthy.load(); healthy.newSeason(); await healthy.waitForSave()
        let badBackup = backupFolder.appendingPathComponent("backup.json")
        try broken.write(to: badBackup)
        healthy = makeModel(backupFolder); await healthy.load()
        check(healthy.saveIssue == nil && healthy.campaign != nil, "healthy primary survives bad backup")
        let preservedBackups = try FileManager.default.contentsOfDirectory(at: backupFolder, includingPropertiesForKeys: nil).filter { $0.lastPathComponent.hasPrefix("recovered-backup-") }
        check(try preservedBackups.count == 1 && Data(contentsOf: preservedBackups[0]) == broken, "bad backup preserved")
        healthy.open(.forecast); await healthy.waitForSave(); check(healthy.saveIssue == nil, "backup rotation resumes safely")
        try future.write(to: badBackup)
        healthy = makeModel(backupFolder); await healthy.load()
        check(healthy.saveIssue == .unsupported && !healthy.canRestoreBackup, "future backup protected")
        check(try Data(contentsOf: badBackup) == future, "future backup untouched")

        // A failed write keeps the pending state blocked; retry persists it without rerunning a choice.
        final class FailureSwitch: @unchecked Sendable {
            private let lock = NSLock(); private var armed = false
            func arm() { lock.lock(); armed = true; lock.unlock() }
            func failIfArmed(_ point: SaveBoundary) throws {
                lock.lock(); defer { lock.unlock() }
                if point == .beforePrimaryReplace && armed { armed = false; throw SaveProblem.unavailable }
            }
        }
        let failure = FailureSwitch(), retryFolder = folder("retry")
        let retryStore = LocalSaveStore(directory: retryFolder, boundary: { try failure.failIfArmed($0) })
        let retry = AppModel(source: PreviewCampaignDataSource(), engine: engine, store: retryStore)
        await retry.load(); retry.newSeason(); await retry.waitForSave()
        retry.open(.forecast); await retry.waitForSave(); retry.open(.planning); await retry.waitForSave()
        retry.selectPlan("support_pickup"); await retry.waitForSave(); retry.open(.service); await retry.waitForSave()
        retry.open(.decision); await retry.waitForSave(); retry.selectChoice("help_pickup"); await retry.waitForSave()
        let beforeFailedWrite = try Data(contentsOf: retryFolder.appendingPathComponent("current.json"))
        failure.arm(); retry.open(.feedback); await retry.waitForSave()
        check(retry.saveIssue == .unavailable && !retry.canEdit, "accepted state blocked on write failure")
        check(try Data(contentsOf: retryFolder.appendingPathComponent("current.json")) == beforeFailedWrite, "write failure leaves prior checkpoint")
        retry.open(.review); check(retry.path.last == .feedback, "cannot advance past failed save")
        await retry.retrySave(); check(retry.saveIssue == nil && retry.campaign?.decisionHistory.count == 1, "retry does not duplicate answer")
        let resumedRetry = makeModel(retryFolder); await resumedRetry.load()
        check(resumedRetry.campaign == retry.campaign && resumedRetry.path.last == .feedback, "retry survives reopening")

        // Real process interruption at three writer boundaries: old or new valid file, never partial JSON.
        for point in [SaveBoundary.temporaryWritten, .beforePrimaryReplace, .primaryReplaced] {
            let url = folder(point.rawValue), old = Data("{\"checkpoint\":\"old\"}".utf8), new = Data("{\"checkpoint\":\"new\"}".utf8)
            let store = LocalSaveStore(directory: url); _ = try await store.load(); try await store.authorize(validatedPrimary: nil)
            try await store.commit(old)
            let child = Process(); child.executableURL = URL(fileURLWithPath: CommandLine.arguments[0])
            child.arguments = ["--crash", url.path, point.rawValue]; try child.run(); child.waitUntilExit()
            check(child.terminationStatus == 91, "child interrupted at boundary")
            let resumed = LocalSaveStore(directory: url), files = try await resumed.load()
            check(files.primary == (point == .primaryReplaced ? new : old), "atomic interruption result")
            check(files.backup == old, "last known good retained")
            check((try? JSONSerialization.jsonObject(with: files.primary!)) != nil, "interrupted file remains complete JSON")
            try await resumed.authorize(validatedPrimary: files.primary); try await resumed.commit(Data("next".utf8))
            check(try Data(contentsOf: url.appendingPathComponent("current.json")) == Data("next".utf8), "stale temporary file ignored")
        }
        // A second writer must not overwrite a newer save based on a stale read.
        let concurrent = folder("conflict"), first = LocalSaveStore(directory: concurrent), second = LocalSaveStore(directory: concurrent)
        _ = try await first.load(); try await first.authorize(validatedPrimary: nil)
        _ = try await second.load(); try await second.authorize(validatedPrimary: nil)
        try await first.commit(Data("first".utf8))
        do { try await second.commit(Data("second".utf8)); preconditionFailure("stale writer accepted") }
        catch { check(error as? SaveProblem == .changedElsewhere, "stale writer rejected") }
        print("PASS: \(checks) persistence assertions; two complete replayed seasons; every transition/selection relaunched; backup/corruption/version/storage checks; three real process interruptions; stale-writer protection")
    }
}
