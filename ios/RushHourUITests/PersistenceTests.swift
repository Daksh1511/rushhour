import XCTest

final class PersistenceTests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }
    @MainActor private func launch(fixture: String? = nil, largestText: Bool = false) -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["--save-profile", UUID().uuidString, "-rushhour.game.brain", "scripted"]
        if let fixture { app.launchArguments += ["--save-fixture", fixture] }
        if largestText { app.launchArguments += ["-UIPreferredContentSizeCategoryName", "UICTContentSizeCategoryAccessibilityXXXL"] }
        app.launch(); return app
    }
    @MainActor private func title(_ text: String, _ app: XCUIApplication) {
        XCTAssertTrue(app.staticTexts[text].waitForExistence(timeout: 25), text)
        settled(app)
    }
    @MainActor private func settled(_ app: XCUIApplication) {
        let done = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in
            !app.descendants(matching: .any).matching(identifier: "saving-progress").firstMatch.exists
        }, object: nil)
        XCTAssertEqual(XCTWaiter.wait(for: [done], timeout: 20), .completed)
    }
    @MainActor private func primary(_ app: XCUIApplication) {
        let ready = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in
            let buttons = app.buttons.matching(identifier: "primary-action")
            return buttons.count == 1 && buttons.firstMatch.isEnabled && buttons.firstMatch.isHittable
        }, object: nil)
        XCTAssertEqual(XCTWaiter.wait(for: [ready], timeout: 20), .completed)
        app.buttons["primary-action"].tap(); settled(app)
    }
    @MainActor private func select(_ id: String, _ app: XCUIApplication) {
        settled(app)
        let button = app.buttons[id]
        for _ in 0..<16 {
            if button.isHittable && button.frame.midY < app.buttons.matching(identifier: "primary-action").firstMatch.frame.minY { break }
            app.swipeUp()
        }
        XCTAssertTrue(button.isHittable); button.tap(); settled(app)
    }
    @MainActor private func relaunch(_ app: XCUIApplication, _ expected: String) {
        settled(app); app.terminate(); app.launch(); title(expected, app)
    }
    @MainActor private func capture(_ name: String) {
        let picture = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        picture.name = "persistence-" + name; picture.lifetime = .keepAlways; add(picture)
    }
    @MainActor func testRelaunchAtEveryOctoberTransition() {
        let app = launch(); title("A little place. A big first season.", app)
        primary(app); relaunch(app, "Opening weekend")
        primary(app); relaunch(app, "The neighborhood is getting curious.")
        primary(app); relaunch(app, "Give your team a plan.")
        select("plan-support_pickup", app); relaunch(app, "Give your team a plan.")
        XCTAssertEqual(app.buttons["plan-support_pickup"].value as? String, "Selected")
        primary(app); relaunch(app, "The team is on the floor.")
        primary(app); relaunch(app, "Your team needs you.")
        XCTAssertFalse(app.buttons["primary-action"].isEnabled)
        select("choice-help_pickup", app); relaunch(app, "Your team needs you.")
        capture("restored-decision")
        primary(app); relaunch(app, "A moment with your team.")
        XCTAssertTrue(app.descendants(matching: .any).matching(identifier: "choice-response").firstMatch.label.contains("Thanks"))
        primary(app); relaunch(app, "One month. A little wiser.")
        XCTAssertTrue(app.staticTexts["review-cash"].label.replacingOccurrences(of: ",", with: "").contains("5120"))
        XCUIDevice.shared.press(.home); app.activate(); title("One month. A little wiser.", app)
        capture("restored-review")
        primary(app); relaunch(app, "The familiar faces")
    }
    @MainActor func testCompletedHistorySurvivesNewSeason() {
        let app = launch(); title("A little place. A big first season.", app); primary(app)
        for _ in 0..<4 {
            primary(app); primary(app)
            select("plan-support_pickup", app); primary(app); primary(app)
            select("choice-help_pickup", app); primary(app); primary(app)
            title("One month. A little wiser.", app); primary(app)
        }
        relaunch(app, "A habit of helping")
        XCTAssertTrue(app.staticTexts["final-cash"].label.replacingOccurrences(of: ",", with: "").contains("5480"))
        primary(app); relaunch(app, "Opening weekend")
        app.navigationBars.buttons.element(boundBy: 0).tap(); settled(app)
        app.buttons["History"].tap(); title("A little history.", app)
        XCTAssertTrue(app.staticTexts["history-count"].label.contains("1 completed")); capture("history")
        let saved = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH %@", "history-season-")).firstMatch
        XCTAssertTrue(saved.waitForExistence(timeout: 10)); saved.tap()
        XCTAssertTrue(app.staticTexts["history-final-cash"].waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["history-final-cash"].label.replacingOccurrences(of: ",", with: "").contains("5480")); capture("history-detail")
        app.buttons["Done"].tap(); relaunch(app, "A little history.")
        XCTAssertTrue(app.staticTexts["history-count"].label.contains("1 completed"))
    }
    @MainActor func testCorruptBackupRecoveryAndUnsupportedProtection() {
        let app = launch(fixture: "corrupt")
        XCTAssertTrue(app.buttons["Use previous save"].waitForExistence(timeout: 25)); capture("corrupt-recovery")
        app.buttons["Use previous save"].tap(); title("A little place. A big first season.", app)
        primary(app); relaunch(app, "Opening weekend"); app.terminate()
        let future = launch(fixture: "unsupported")
        XCTAssertTrue(future.buttons["Play without saving"].waitForExistence(timeout: 25))
        XCTAssertFalse(future.buttons["Use previous save"].exists); capture("unsupported-protected")
        future.buttons["Play without saving"].tap(); title("A little place. A big first season.", future)
        primary(future); title("Opening weekend", future)
        future.terminate(); future.launch()
        XCTAssertTrue(future.buttons["Play without saving"].waitForExistence(timeout: 25))
    }
    @MainActor func testRecoveryAtLargestText() {
        let app = launch(fixture: "corrupt", largestText: true)
        let recover = app.buttons["Use previous save"]
        XCTAssertTrue(recover.waitForExistence(timeout: 25))
        for _ in 0..<12 {
            if recover.isHittable && recover.frame.midY < app.frame.maxY - 40 { break }
            app.swipeUp()
        }
        XCTAssertTrue(recover.isHittable); capture("recovery-largest-text")
        recover.tap(); title("A little place. A big first season.", app)
        XCTAssertFalse(app.descendants(matching: .any).matching(identifier: "save-recovery").firstMatch.exists)
    }
    @MainActor func testBadBackupPreservedWithHealthyPrimary() {
        let app = launch(fixture: "bad-backup"); title("A little place. A big first season.", app)
        primary(app); relaunch(app, "Opening weekend"); app.terminate()
        let future = launch(fixture: "unsupported-backup")
        XCTAssertTrue(future.buttons["Play without saving"].waitForExistence(timeout: 25))
        XCTAssertFalse(future.buttons["Use previous save"].exists)
        future.terminate(); future.launch()
        XCTAssertTrue(future.buttons["Play without saving"].waitForExistence(timeout: 25))
    }
    @MainActor func testUnavailableStorageAndSavedMovementPreference() {
        let blocked = launch(fixture: "unavailable")
        XCTAssertTrue(blocked.buttons["Try again"].waitForExistence(timeout: 25)); capture("storage-unavailable")
        XCTAssertFalse(blocked.buttons["Use previous save"].exists); blocked.terminate()
        let app = launch(); title("A little place. A big first season.", app)
        app.buttons["Settings"].tap(); title("A few small comforts.", app)
        app.switches["movement-toggle"].tap(); settled(app)
        app.terminate(); app.launch(); title("A little place. A big first season.", app)
        app.buttons["Settings"].tap(); title("A few small comforts.", app)
        XCTAssertEqual(app.switches["movement-toggle"].value as? String, "0")
    }
}
