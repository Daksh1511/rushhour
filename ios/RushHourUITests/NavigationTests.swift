import XCTest

final class NavigationTests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    @MainActor
    func testJourneyBackAndSelections() {
        let app = launch(); ready(app)
        let seasonInfo = app.buttons["info-season-start"]; reveal(seasonInfo, app)
        XCTAssertFalse(app.staticTexts["details-season-start-0"].exists)
        seasonInfo.tap(); XCTAssertTrue(app.staticTexts["details-season-start-0"].waitForExistence(timeout: 5))
        seasonInfo.tap(); XCTAssertFalse(app.staticTexts["details-season-start-0"].exists)
        tapPrimary(app)
        for (index, month) in ["October", "November", "December", "January"].enumerated() {
            XCTAssertTrue(app.staticTexts["\(month.uppercased()) · YOUR RESTAURANT"].waitForExistence(timeout: 10))
            if index == 1 {
                app.buttons["season-progress-button"].tap()
                let october = app.buttons["season-month-oct"]
                XCTAssertTrue(october.waitForExistence(timeout: 10)); october.tap()
                XCTAssertTrue(app.staticTexts["October results"].waitForExistence(timeout: 5))
                let cash = app.buttons["info-history-cash"]
                XCTAssertTrue(cash.waitForExistence(timeout: 5)); cash.tap()
                XCTAssertTrue(app.staticTexts["details-history-cash-0"].waitForExistence(timeout: 5))
                app.buttons["info-history-profit"].tap()
                XCTAssertTrue(app.staticTexts["details-history-profit-0"].waitForExistence(timeout: 5))
                XCTAssertFalse(app.staticTexts["details-history-cash-0"].exists)
                app.buttons["Done"].tap()
            }
            tapPrimary(app); tapPrimary(app)
            title("Give your team a plan.", app)
            XCTAssertFalse(app.buttons["primary-action"].isEnabled)
            let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
            tapPrimary(app); title("The team is on the floor.", app)
            if index == 0 {
                back(app); title("Give your team a plan.", app)
                XCTAssertEqual(app.buttons["plan-support_pickup"].value as? String, "Selected")
                tapPrimary(app); title("The team is on the floor.", app)
                capture("service", app)
            }
            tapPrimary(app); title("Your team needs you.", app)
            XCTAssertFalse(app.buttons["primary-action"].isEnabled)
            let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap()
            if index == 0 { capture("decision", app) }
            tapPrimary(app); title("A moment with your team.", app)
            XCTAssertTrue(app.staticTexts["choice-response"].exists)
            if index == 0 { capture("feedback", app) }
            tapPrimary(app); title("One month. A little wiser.", app)
            if index == 0 {
                let reviewInfo = app.buttons["info-monthly-review"]; reveal(reviewInfo, app)
                XCTAssertFalse(app.staticTexts["details-monthly-review-0"].exists)
                reviewInfo.tap(); XCTAssertTrue(app.staticTexts["details-monthly-review-0"].waitForExistence(timeout: 5))
                reviewInfo.tap()
            }
            capture("review-\(index)", app)
            tapPrimary(app)
        }
        title("A habit of helping", app)
        let cash = app.staticTexts["final-cash"]; reveal(cash, app)
        XCTAssertTrue(cash.label.replacingOccurrences(of: ",", with: "").contains("5480"))
        let chartInfo = app.buttons["info-monthly-profit"]; reveal(chartInfo, app)
        XCTAssertFalse(app.staticTexts["details-monthly-profit-0"].exists)
        chartInfo.tap(); XCTAssertTrue(app.staticTexts["details-monthly-profit-0"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "profit")).firstMatch.exists)
        chartInfo.tap(); XCTAssertFalse(app.staticTexts["details-monthly-profit-0"].exists)
        capture("results", app)
        tapPrimary(app)
        title("Opening weekend", app)
        tapPrimary(app); tapPrimary(app)
        title("Give your team a plan.", app)
        XCTAssertFalse(app.buttons["primary-action"].isEnabled)
    }

    @MainActor
    func testGuestEntryWhenSignInIsNotConfigured() {
        let app = XCUIApplication()
        app.launchArguments = ["--memory-only", "--auth-preview", "-rushhour.game.brain", "scripted"]
        app.launch()
        XCTAssertTrue(app.staticTexts["auth-unavailable"].waitForExistence(timeout: 30))
        let guestImage = XCTAttachment(screenshot: XCUIScreen.main.screenshot()); guestImage.name = "auth-guest-entry"; guestImage.lifetime = .keepAlways; add(guestImage)
        XCTAssertFalse(app.buttons["Continue with Google"].isEnabled)
        XCTAssertFalse(app.buttons["Continue with Apple"].isEnabled)
        XCTAssertFalse(app.buttons["Continue with email"].isEnabled)
        app.buttons["continue-guest"].tap()
        ready(app); tapPrimary(app)
        XCTAssertTrue(app.staticTexts["Opening weekend"].waitForExistence(timeout: 10))
    }

    @MainActor
    func testConfiguredEmailRejectsInvalidAddress() throws {
        let app = XCUIApplication(); app.launchArguments = ["--memory-only", "--auth-preview", "-rushhour.game.brain", "scripted"]; app.launch()
        let emailButton = app.buttons["Continue with email"]
        XCTAssertTrue(emailButton.waitForExistence(timeout: 30))
        try XCTSkipUnless(emailButton.isEnabled, "Account provider configuration is not present")
        XCTAssertFalse(app.buttons["Continue with Apple"].isEnabled)
        XCTAssertFalse(app.buttons["Continue with Google"].isEnabled)
        emailButton.tap()
        let field = app.textFields["Email address"]
        XCTAssertTrue(field.waitForExistence(timeout: 5)); field.tap(); field.typeText("not-an-email")
        app.buttons["Send sign-in link"].tap()
        XCTAssertTrue(app.staticTexts["Enter a valid email address."].waitForExistence(timeout: 5))
        XCTAssertFalse(app.textFields["Email code"].exists)
        app.buttons["continue-guest"].tap()
        XCTAssertTrue(app.staticTexts["A little place. A big first season."].waitForExistence(timeout: 10))
    }

    @MainActor
    func testOpenSourceNoticesAreBundled() {
        let app = launch(); ready(app); app.buttons["Settings"].tap()
        let notices = app.buttons["Open-source notices"]
        for _ in 0..<8 { if notices.isHittable { break }; app.swipeUp() }
        XCTAssertTrue(notices.isHittable); notices.tap()
        XCTAssertTrue(app.navigationBars["Open-source notices"].waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "MIT License")).firstMatch.exists)
        app.buttons["Done"].tap()
    }

    @MainActor
    func testChangeSituationInSettings() {
        let app = launch(); ready(app); tapPrimary(app)
        XCTAssertTrue(app.staticTexts["Opening weekend"].waitForExistence(timeout: 10))
        app.buttons["Settings"].tap()
        let change = app.buttons["settings-change-situation"]
        XCTAssertTrue(change.waitForExistence(timeout: 10)); change.tap()
        let situation = app.buttons["situation-sup_unreliable"]
        XCTAssertTrue(situation.waitForExistence(timeout: 10)); situation.tap()
        let confirm = app.buttons["Start new season"]
        XCTAssertTrue(confirm.waitForExistence(timeout: 5))
        app.buttons["Cancel"].tap()
        XCTAssertTrue(situation.waitForExistence(timeout: 5))
        situation.tap(); XCTAssertTrue(confirm.waitForExistence(timeout: 5)); confirm.tap()
        XCTAssertTrue(app.staticTexts["Unreliable main supplier"].waitForExistence(timeout: 15))
        XCTAssertTrue(app.staticTexts["OCTOBER · YOUR RESTAURANT"].exists)
    }

    @MainActor
    func testSituationAndRestartEarlierMonth() {
        let app = launch(); ready(app)
        let picker = app.buttons["situation-picker"]
        reveal(picker, app); picker.tap()
        let situation = app.buttons["situation-sup_unreliable"]
        for _ in 0..<6 where !situation.exists { app.swipeUp() }
        XCTAssertTrue(situation.waitForExistence(timeout: 5))
        let situationsImage = XCTAttachment(screenshot: XCUIScreen.main.screenshot()); situationsImage.name = "situation-list"; situationsImage.lifetime = .keepAlways; add(situationsImage)
        situation.tap()
        tapPrimary(app)
        XCTAssertTrue(app.staticTexts["Unreliable main supplier"].waitForExistence(timeout: 10))
        tapPrimary(app); tapPrimary(app)
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap(); tapPrimary(app)
        tapPrimary(app)
        let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap(); tapPrimary(app)
        tapPrimary(app); tapPrimary(app)
        XCTAssertTrue(app.staticTexts["NOVEMBER · YOUR RESTAURANT"].waitForExistence(timeout: 10))
        app.buttons["Settings"].tap()
        let restart = app.buttons["restart-oct"]
        XCTAssertTrue(restart.waitForExistence(timeout: 10)); restart.tap()
        let confirm = app.buttons["Restart month"]
        XCTAssertTrue(confirm.waitForExistence(timeout: 5))
        let restartImage = XCTAttachment(screenshot: XCUIScreen.main.screenshot()); restartImage.name = "restart-confirmation"; restartImage.lifetime = .keepAlways; add(restartImage)
        confirm.tap()
        XCTAssertTrue(app.staticTexts["OCTOBER · YOUR RESTAURANT"].waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["Unreliable main supplier"].exists)
        tapPrimary(app); tapPrimary(app)
        XCTAssertFalse(app.buttons["primary-action"].isEnabled)
    }

    @MainActor
    func testLoadFailureRetryAndEmptyState() {
        let app = launch(["--fixture", "fail-once"])
        title("We couldn’t get things ready.", app)
        capture("load-error", app)
        tapPrimary(app)
        ready(app)
        app.terminate()
        app.launchArguments = ["--fixture", "empty", "-rushhour.game.brain", "scripted"]
        app.launch()
        title("The tables are waiting.", app)
        capture("empty-content", app)
        XCTAssertFalse(app.buttons["Start season"].exists)
        app.buttons["Settings"].tap()
        title("A few small comforts.", app)
        back(app)
        title("The tables are waiting.", app)
    }

    @MainActor
    func testLoadingKeepsUtilityNavigationAvailable() {
        let app = launch(["--fixture", "loading"])
        title("Setting the table…", app)
        XCTAssertTrue(app.descendants(matching: .any)["content-loading"].exists)
        capture("loading", app)
        app.buttons["History"].tap()
        title("Your story starts here.", app)
        back(app)
        title("Setting the table…", app)
    }

    @MainActor
    func testSceneErrorCanRecoverWithoutBlockingNavigation() {
        let app = launch(["--scene-failure"])
        ready(app)
        let retry = app.buttons["Reload restaurant"]
        XCTAssertTrue(retry.waitForExistence(timeout: 20))
        capture("scene-error", app)
        retry.tap()
        let caption = app.descendants(matching: .any).matching(identifier: "app-restaurant-caption").firstMatch
        let loaded = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: caption)
        XCTAssertEqual(XCTWaiter.wait(for: [loaded], timeout: 30), .completed)
        XCTAssertFalse(retry.exists)
        tapPrimary(app)
        title("Opening weekend", app)
    }

    @MainActor
    func testLargestTextNavigation() {
        let app = launch(["-UIPreferredContentSizeCategoryName", "UICTContentSizeCategoryAccessibilityXXXL"])
        ready(app); tapPrimary(app); tapPrimary(app); tapPrimary(app)
        title("Give your team a plan.", app)
        let plan = app.buttons["plan-steady_floor"]; reveal(plan, app); plan.tap()
        capture("planning-largest-text", app); tapPrimary(app); tapPrimary(app)
        title("Your team needs you.", app)
        let choice = app.buttons["choice-keep_stations"]; reveal(choice, app); choice.tap()
        capture("decision-largest-text", app); tapPrimary(app)
        title("A moment with your team.", app); capture("feedback-largest-text", app)
        tapPrimary(app); title("One month. A little wiser.", app)
        capture("review-largest-text", app); tapPrimary(app)
        title("The familiar faces", app)
    }

    @MainActor
    func testFeedbackRestaurantLoads() {
        let app = launch(); ready(app); tapPrimary(app); tapPrimary(app); tapPrimary(app)
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
        tapPrimary(app)
        title("The team is on the floor.", app)
        let service = app.descendants(matching: .any).matching(identifier: "app-restaurant-caption").firstMatch
        let serviceLoaded = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: service)
        XCTAssertEqual(XCTWaiter.wait(for: [serviceLoaded], timeout: 40), .completed)
        Thread.sleep(forTimeInterval: 6)
        app.swipeUp()
        capture("service-ready", app)
        tapPrimary(app)
        let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap(); tapPrimary(app)
        title("A moment with your team.", app)
        let caption = app.descendants(matching: .any).matching(identifier: "app-restaurant-caption").firstMatch
        let loaded = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: caption)
        XCTAssertEqual(XCTWaiter.wait(for: [loaded], timeout: 40), .completed)
        Thread.sleep(forTimeInterval: 6)
        app.swipeUp()
        capture("feedback-ready", app)
        XCTAssertTrue(app.staticTexts["Service paused · take your time"].exists)
    }

    @MainActor
    func testServiceChoreographyAndSpeaker() {
        let app = launch(); ready(app); tapPrimary(app); tapPrimary(app); tapPrimary(app)
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap(); tapPrimary(app)
        let summary = app.staticTexts["service-summary"]
        XCTAssertTrue(summary.waitForExistence(timeout: 30))
        let served = XCTNSPredicateExpectation(predicate: NSPredicate(format: "label CONTAINS %@", "Guest 1: dining"), object: summary)
        XCTAssertEqual(XCTWaiter.wait(for: [served], timeout: 70), .completed)
        Thread.sleep(forTimeInterval: 2) // Inspect rendered dishes after the stage label changes.
        capture("choreography-served", app)
        XCUIDevice.shared.press(.home)
        Thread.sleep(forTimeInterval: 3)
        app.activate()
        XCTAssertTrue(summary.waitForExistence(timeout: 10))
        tapPrimary(app)
        XCTAssertTrue(app.staticTexts["Sam · Your shift lead"].waitForExistence(timeout: 10))
        let full = app.buttons["show-full-message"]
        if full.waitForExistence(timeout: 2) { reveal(full, app); full.tap() }
        let dialogue = app.descendants(matching: .any).matching(identifier: "decision-dialogue").firstMatch
        XCTAssertTrue(dialogue.waitForExistence(timeout: 10))
        XCTAssertTrue(dialogue.label.contains("Can you cover pickup"))
        app.swipeDown(); Thread.sleep(forTimeInterval: 6)
        capture("speaker", app)
        let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap(); tapPrimary(app)
        XCTAssertTrue(app.staticTexts["Service paused · take your time"].waitForExistence(timeout: 15))
        let response = app.descendants(matching: .any).matching(identifier: "choice-response").firstMatch
        XCTAssertTrue(response.waitForExistence(timeout: 10))
        XCTAssertTrue(response.label.contains("Thanks"))
        let caption = app.descendants(matching: .any).matching(identifier: "app-restaurant-caption").firstMatch
        let loaded = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: caption)
        XCTAssertEqual(XCTWaiter.wait(for: [loaded], timeout: 40), .completed)
        Thread.sleep(forTimeInterval: 6) // Asset readiness precedes settled simulator Metal output.
        capture("speaker-response", app)
    }

    @MainActor
    func testMovementOffDialogue() {
        let app = launch(); ready(app)
        app.buttons["Settings"].tap()
        let toggle = app.switches["movement-toggle"]
        XCTAssertTrue(toggle.waitForExistence(timeout: 10)); toggle.tap()
        back(app); tapPrimary(app); tapPrimary(app); tapPrimary(app)
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap(); tapPrimary(app)
        let summary = app.staticTexts["service-summary"]
        let still = XCTNSPredicateExpectation(predicate: NSPredicate(format: "label CONTAINS %@", "Movement is off"), object: summary)
        XCTAssertEqual(XCTWaiter.wait(for: [still], timeout: 35), .completed)
        Thread.sleep(forTimeInterval: 6); capture("movement-off", app)
        tapPrimary(app)
        let dialogue = app.descendants(matching: .any).matching(identifier: "decision-dialogue").firstMatch
        XCTAssertTrue(dialogue.waitForExistence(timeout: 10))
        XCTAssertTrue(dialogue.label.contains("Can you cover pickup"))
        XCTAssertFalse(app.buttons["show-full-message"].exists)
        let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap()
        XCTAssertTrue(app.buttons["primary-action"].isEnabled); capture("movement-off-choice", app)
        tapPrimary(app); tapPrimary(app)
        XCTAssertTrue(app.staticTexts["review-cash"].waitForExistence(timeout: 10))
        XCTAssertTrue(app.staticTexts["review-cash"].label.replacingOccurrences(of: ",", with: "").contains("5120"))
    }

    @MainActor private func launch(_ arguments: [String] = [], useScriptedFixture: Bool = true) -> XCUIApplication {
        let app = XCUIApplication(); app.launchArguments = ["--memory-only"] + (useScriptedFixture ? ["-rushhour.game.brain", "scripted"] : []) + arguments; app.launch(); return app
    }
    @MainActor private func title(_ value: String, _ app: XCUIApplication) {
        XCTAssertTrue(app.staticTexts[value].waitForExistence(timeout: 10), value)
        // Both outgoing and incoming actions can be accessible during a push animation.
        let settled = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in
            app.buttons.matching(identifier: "primary-action").count <= 1
        }, object: nil)
        XCTAssertEqual(XCTWaiter.wait(for: [settled], timeout: 10), .completed)
    }
    @MainActor private func ready(_ app: XCUIApplication) {
        title("A little place. A big first season.", app)
        reachable(app.buttons["primary-action"])
    }
    @MainActor private func waitForSingleAction(_ app: XCUIApplication) {
        // During a navigation transition both incoming and outgoing actions can exist.
        let settled = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in
            app.buttons.matching(identifier: "primary-action").count == 1
        }, object: nil)
        XCTAssertEqual(XCTWaiter.wait(for: [settled], timeout: 15), .completed)
    }
    @MainActor private func reachable(_ element: XCUIElement) {
        let expectation = XCTNSPredicateExpectation(predicate: NSPredicate(format: "hittable == true"), object: element)
        XCTAssertEqual(XCTWaiter.wait(for: [expectation], timeout: 10), .completed)
    }
    @MainActor private func tapPrimary(_ app: XCUIApplication) {
        waitForSingleAction(app)
        let button = app.buttons["primary-action"]
        reachable(button)
        XCTAssertTrue(button.isEnabled)
        XCTAssertLessThanOrEqual(button.frame.maxY, app.frame.maxY - 16)
        button.tap()
    }
    @MainActor private func back(_ app: XCUIApplication) {
        let button = app.navigationBars.buttons.element(boundBy: 0)
        reachable(button); button.tap()
    }
    @MainActor private func reveal(_ element: XCUIElement, _ app: XCUIApplication) {
        waitForSingleAction(app)
        for _ in 0..<18 {
            let top = app.navigationBars.firstMatch.frame.maxY + 8
            let bottom = app.buttons["primary-action"].frame.minY - 12
            if element.isHittable && element.frame.minY >= top && element.frame.maxY < bottom { return }
            let start = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.55))
            let end = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: element.frame.minY < top ? 0.70 : 0.40))
            start.press(forDuration: 0.05, thenDragTo: end)
        }
        XCTFail("Could not reveal the requested control clear of navigation and footer.")
    }
    @MainActor private func capture(_ name: String, _ app: XCUIApplication) {
        let picture = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        picture.name = "navigation-" + name; picture.lifetime = .keepAlways; add(picture)
        let action = app.buttons["primary-action"]
        var frames = "screen=\(app.frame)"
        if action.exists { frames += " primary=\(action.frame) enabled=\(action.isEnabled)" }
        let data = XCTAttachment(string: frames)
        data.name = "navigation-" + name + "-frames"; data.lifetime = .keepAlways; add(data)
    }
}

extension NavigationTests {
    @MainActor
    func testTeammateEngineDefaultAndLaterChoice() {
        let app = XCUIApplication()
        // Simulate an installation that has not yet received the one-time default update.
        app.launchArguments = ["--memory-only", "-rushhour.game.teammateDefaultApplied", "NO"]
        app.launch(); ready(app); app.buttons["Settings"].tap()
        XCTAssertTrue(app.staticTexts["Playing with your teammate’s simulation"].waitForExistence(timeout: 15))
        let toggle = app.buttons["switch-game-engine"]
        for _ in 0..<5 where !toggle.isHittable { app.swipeUp() }
        toggle.tap(); app.buttons["Switch engine"].tap(); ready(app)
        app.terminate(); app.launchArguments = ["--memory-only"]; app.launch(); ready(app)
        app.buttons["Settings"].tap()
        XCTAssertTrue(app.staticTexts["Playing the original scripted season"].waitForExistence(timeout: 15))
        for _ in 0..<5 where !toggle.isHittable { app.swipeUp() }
        toggle.tap(); app.buttons["Switch engine"].tap(); ready(app)
    }
    @MainActor
    func testSwitchToTeammateEngineAndPlayDecision() {
        let app = launch(useScriptedFixture: false); ready(app)
        app.buttons["Settings"].tap()
        let toggle = app.buttons["switch-game-engine"]
        for _ in 0..<5 where !toggle.isHittable { app.swipeUp() }
        XCTAssertTrue(toggle.waitForExistence(timeout: 10))
        if toggle.label == "Switch to original game" {
            toggle.tap(); app.buttons["Switch engine"].tap(); ready(app); app.buttons["Settings"].tap()
            for _ in 0..<5 where !toggle.isHittable { app.swipeUp() }
        }
        toggle.tap()
        XCTAssertTrue(app.buttons["Switch engine"].waitForExistence(timeout: 5)); app.buttons["Switch engine"].tap()
        XCTAssertTrue(app.staticTexts["A little place. A big first season."].waitForExistence(timeout: 15))
        tapPrimary(app); tapPrimary(app); tapPrimary(app)
        XCTAssertTrue(app.steppers["plan-staffing"].waitForExistence(timeout: 15))
        tapPrimary(app); tapPrimary(app)
        let choice = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'choice-'")).firstMatch
        reveal(choice, app); XCTAssertTrue(choice.waitForExistence(timeout: 15)); choice.tap()
        tapPrimary(app); title("Your decision", app)
        tapPrimary(app)
        XCTAssertFalse(app.alerts["We couldn’t continue"].exists)
        app.buttons["Settings"].tap()
        for _ in 0..<5 where !toggle.isHittable { app.swipeUp() }
        XCTAssertTrue(toggle.waitForExistence(timeout: 10)); toggle.tap()
        app.buttons["Switch engine"].tap()
        XCTAssertTrue(app.staticTexts["A little place. A big first season."].waitForExistence(timeout: 15))
    }
}

extension NavigationTests {
    @MainActor
    func testSimulationDecisionChangingPlanSavesAndContinues() {
        let app = XCUIApplication()
        app.launchArguments = ["--save-profile", UUID().uuidString, "-rushhour.game.brain", "teammate"]
        app.launch(); ready(app)
        let picker = app.buttons["situation-picker"]; reveal(picker, app); picker.tap()
        let situation = app.buttons["situation-sup_unreliable"]
        for _ in 0..<6 where !situation.exists { app.swipeUp() }
        XCTAssertTrue(situation.waitForExistence(timeout: 10)); situation.tap()
        tapPrimary(app); tapPrimary(app); tapPrimary(app)
        let training = app.switches["plan-training"]; reveal(training, app); training.tap()
        tapPrimary(app); tapPrimary(app)
        let first = app.buttons["choice-choice_0"]; reveal(first, app); first.tap(); tapPrimary(app)
        title("Your decision", app); tapPrimary(app)
        let cutHours = app.buttons["choice-choice_1"]; reveal(cutHours, app)
        XCTAssertTrue(cutHours.waitForExistence(timeout: 15)); cutHours.tap(); tapPrimary(app)
        title("Your decision", app)
        XCTAssertFalse(app.otherElements["save-recovery"].exists)
        tapPrimary(app); title("One month. A little wiser.", app)
        XCTAssertFalse(app.otherElements["save-recovery"].exists)
    }
}

extension NavigationTests {
    @MainActor
    func testForecastShowsEmptyAndFlaggedRisks() {
        let app = XCUIApplication()
        app.launchArguments = ["--memory-only", "-rushhour.game.brain", "teammate"]
        app.launch(); ready(app); tapPrimary(app); tapPrimary(app)
        let forecastInfo = app.buttons["info-forecast-watch"]
        XCTAssertTrue(forecastInfo.waitForExistence(timeout: 15))
        XCTAssertFalse(app.staticTexts["details-forecast-watch-0"].exists)
        forecastInfo.tap(); XCTAssertTrue(app.staticTexts["details-forecast-watch-0"].waitForExistence(timeout: 5))
        let eventInfo = app.buttons["info-forecast-events"]
        eventInfo.tap()
        XCTAssertTrue(app.staticTexts["details-forecast-events-0"].waitForExistence(timeout: 5))
        XCTAssertFalse(app.staticTexts["details-forecast-watch-0"].exists)
        XCTAssertTrue(app.descendants(matching: .any)["forecast-capacity"].exists)
        app.terminate(); app.launch(); ready(app)
        let picker = app.buttons["situation-picker"]; reveal(picker, app); picker.tap()
        let situation = app.buttons["situation-sup_unreliable"]
        for _ in 0..<6 where !situation.exists { app.swipeUp() }
        XCTAssertTrue(situation.waitForExistence(timeout: 10)); situation.tap()
        tapPrimary(app); tapPrimary(app)
        let riskInfo = app.buttons["info-forecast-watch"]
        XCTAssertTrue(riskInfo.waitForExistence(timeout: 15)); riskInfo.tap()
        let risk = app.staticTexts.matching(NSPredicate(format: "identifier BEGINSWITH %@ AND label CONTAINS[cd] %@", "details-forecast-watch-", "supplier")).firstMatch
        XCTAssertTrue(risk.waitForExistence(timeout: 15))
    }
}

extension NavigationTests {
    @MainActor
    func testUpdatedEngineExplainsDecisionAndPreview() {
        let app = XCUIApplication()
        app.launchArguments = ["--memory-only", "-rushhour.game.brain", "teammate"]
        app.launch(); ready(app)
        let picker=app.buttons["situation-picker"]; reveal(picker, app); picker.tap()
        let situation=app.buttons["situation-sup_unreliable"]
        XCTAssertTrue(situation.waitForExistence(timeout: 15)); situation.tap(); tapPrimary(app)
        XCTAssertTrue(app.descendants(matching: .any)["scenario-briefing"].waitForExistence(timeout: 15))
        let overview = app.buttons["info-mission-overview"]; reveal(overview, app); overview.tap()
        let criterion = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH %@ AND identifier != %@", "info-mission-", "info-mission-overview")).firstMatch
        reveal(criterion, app); criterion.tap()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "identifier BEGINSWITH %@", "details-mission-")).firstMatch.waitForExistence(timeout: 5))
        let progress = app.buttons["season-progress-button"]; progress.tap()
        XCTAssertTrue(app.buttons["season-month-oct"].waitForExistence(timeout: 10))
        app.buttons["season-month-nov"].tap()
        XCTAssertTrue(app.staticTexts["This month is pending."].waitForExistence(timeout: 5))
        app.buttons["Done"].tap()
        tapPrimary(app); tapPrimary(app)
        XCTAssertTrue(app.steppers["plan-staffing"].waitForExistence(timeout: 15))
        tapPrimary(app); tapPrimary(app)
        XCTAssertTrue(app.descendants(matching: .any)["decision-context"].waitForExistence(timeout: 15))
        let choice=app.buttons["choice-choice_0"]; reveal(choice,app)
        let detail=app.staticTexts["choice-detail-choice_0"]
        let info=app.buttons["choice-info-choice_0"]
        XCTAssertFalse(detail.exists)
        reveal(info,app); info.tap()
        XCTAssertTrue(detail.waitForExistence(timeout: 10))
        XCTAssertTrue(detail.label.localizedCaseInsensitiveContains("ingredients"), detail.label)
        let preview=app.staticTexts["decision-preview-choice_0"]; reveal(preview,app)
        XCTAssertFalse(preview.label.isEmpty)
        XCTAssertFalse(app.buttons["primary-action"].isEnabled)
        reveal(info,app); info.tap(); XCTAssertFalse(detail.exists)
        reveal(choice,app); choice.tap(); XCTAssertFalse(detail.exists)
        tapPrimary(app)
        let receipt=app.descendants(matching: .any)["choice-response"]
        XCTAssertTrue(receipt.waitForExistence(timeout: 15))
        XCTAssertTrue(receipt.label.localizedCaseInsensitiveContains("cash"), receipt.label)
    }
}

extension NavigationTests {
    @MainActor
    func testMonthlyPlanningAdjustsEstimatesAndRestoresDraft() {
        let app = XCUIApplication()
        app.launchArguments = ["--save-profile", UUID().uuidString, "-rushhour.game.brain", "teammate"]
        app.launch(); ready(app); tapPrimary(app); tapPrimary(app); tapPrimary(app)
        let staff = app.steppers["plan-staffing"]
        XCTAssertTrue(staff.waitForExistence(timeout: 15))
        let planInfo = app.buttons["info-plan-upfront"]; reveal(planInfo, app)
        XCTAssertFalse(app.staticTexts["details-plan-upfront-0"].exists)
        planInfo.tap(); XCTAssertTrue(app.staticTexts["details-plan-upfront-0"].waitForExistence(timeout: 5))
        let cashInfo = app.buttons["info-plan-cash"]
        cashInfo.tap(); XCTAssertTrue(app.staticTexts["details-plan-cash-0"].waitForExistence(timeout: 5))
        XCTAssertFalse(app.staticTexts["details-plan-upfront-0"].exists)
        cashInfo.tap()
        XCTAssertFalse(app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", "These are estimates, not guaranteed outcomes")).firstMatch.exists)
        let training = app.switches["plan-training"]; reveal(training, app); training.tap()
        let extra = app.buttons["Extra"]; reveal(extra, app); extra.tap()
        let preview = app.staticTexts["plan-upfront"]; reveal(preview, app)
        XCTAssertTrue(preview.label.contains("300"), preview.label)
        app.terminate(); app.launch()
        if !app.staticTexts["Give your team a plan."].waitForExistence(timeout: 15) { ready(app); tapPrimary(app) }
        let restoredTraining = app.switches["plan-training"]; reveal(restoredTraining, app)
        XCTAssertEqual(restoredTraining.value as? String, "1")
        let restoredPreview = app.staticTexts["plan-upfront"]; reveal(restoredPreview, app)
        XCTAssertTrue(restoredPreview.label.contains("300"), restoredPreview.label)
        tapPrimary(app); title("The team is on the floor.", app)
        XCTAssertFalse(app.otherElements["save-recovery"].exists)
    }
}

extension NavigationTests {
    @MainActor
    func testMonthlyPlanAdvancedControlsUpdatePreview() {
        let app=XCUIApplication();app.launchArguments=["--memory-only", "-rushhour.game.brain", "teammate"]
        app.launch();ready(app);tapPrimary(app);tapPrimary(app);tapPrimary(app)
        let advanced=app.buttons["More options: pricing, promotion and reserve"];reveal(advanced,app);advanced.tap()
        let price=app.steppers["plan-price"];reveal(price,app);price.buttons["plan-price-Increment"].tap()
        let promotion=app.buttons["plan-promotion"];reveal(promotion,app);promotion.tap()
        let ads=app.buttons["Local ads"];XCTAssertTrue(ads.waitForExistence(timeout: 10));ads.tap()
        let budget=app.steppers["plan-promotion-budget"];reveal(budget,app);budget.buttons["plan-promotion-budget-Increment"].tap()
        let reserve=app.steppers["plan-reserve"];reveal(reserve,app);reserve.buttons["plan-reserve-Increment"].tap()
        let upfront=app.staticTexts["plan-upfront"];reveal(upfront,app);XCTAssertTrue(upfront.label.contains("100"),upfront.label)
        tapPrimary(app);title("The team is on the floor.",app)
    }
}

extension NavigationTests {
    @MainActor
    func testScenarioSpecificStartingMissionAndCash() {
        let app = XCUIApplication()
        app.launchArguments = ["--memory-only", "-rushhour.game.brain", "teammate"]
        app.launch(); ready(app)
        let picker = app.buttons["situation-picker"]; reveal(picker, app); picker.tap()
        let situation = app.buttons["situation-sup_spoilage"]
        for _ in 0..<6 where !situation.exists { app.swipeUp() }
        XCTAssertTrue(situation.waitForExistence(timeout: 10)); situation.tap(); tapPrimary(app)
        let mission = app.staticTexts["Make inventory productive"]
        XCTAssertTrue(mission.waitForExistence(timeout: 15))
        let cash = app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "9,500")).firstMatch
        XCTAssertTrue(cash.waitForExistence(timeout: 10))
    }
}
