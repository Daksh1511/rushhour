import XCTest

final class NavigationTests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    @MainActor
    func testJourneyBackAndSelections() {
        let app = launch()
        ready(app)
        capture("home", app)
        tapPrimary(app)
        title("A small team. A busy weekend.", app)
        tapPrimary(app)
        title("The neighborhood is getting curious.", app)
        capture("forecast", app)
        tapPrimary(app)
        title("Give your team a plan.", app)
        XCTAssertFalse(app.buttons["primary-action"].isEnabled)
        XCTAssertFalse(app.buttons["plan-extra_shift"].isEnabled)
        app.buttons["plan-support_pickup"].tap()
        tapPrimary(app)
        title("The lunch rush is on.", app)
        back(app)
        title("Give your team a plan.", app)
        XCTAssertEqual(app.buttons["plan-support_pickup"].value as? String, "Selected")
        app.buttons["plan-steady_floor"].tap()
        tapPrimary(app)
        tapPrimary(app)
        title("Your team needs you.", app)
        XCTAssertFalse(app.buttons["primary-action"].isEnabled)
        let first = app.buttons["choice-help_pickup"]
        reveal(first, app)
        first.tap()
        tapPrimary(app)
        title("One rush. A little wiser.", app)
        XCTAssertTrue(app.staticTexts["Keep the floor steady"].exists)
        XCTAssertTrue(app.staticTexts["I’ll help at pickup"].exists)
        back(app)
        let alternate = app.buttons["choice-keep_stations"]
        reveal(alternate, app)
        alternate.tap()
        tapPrimary(app)
        title("One rush. A little wiser.", app)
        XCTAssertTrue(app.staticTexts["Let’s keep our stations"].exists)
        capture("review", app)
        tapPrimary(app)
        title("Small choices.\nA season of stories.", app)
        capture("results", app)
        tapPrimary(app)
        ready(app)
        app.buttons["History"].tap()
        title("Your story starts here.", app)
        XCTAssertTrue(app.staticTexts["history-empty"].exists)
        capture("history", app)
        back(app)
        ready(app)
        app.buttons["Settings"].tap()
        title("A few small comforts.", app)
        let toggle = app.switches["movement-toggle"]
        XCTAssertTrue(toggle.waitForExistence(timeout: 5))
        toggle.tap()
        XCTAssertEqual(toggle.value as? String, "0")
        capture("settings", app)
        back(app)
        app.buttons["Settings"].tap()
        XCTAssertEqual(app.switches["movement-toggle"].value as? String, "0")
        back(app)
        tapPrimary(app)
        tapPrimary(app)
        tapPrimary(app)
        title("Give your team a plan.", app)
        XCTAssertFalse(app.buttons["primary-action"].isEnabled, "A fresh preview clears the old plan")
    }

    @MainActor
    func testLoadFailureRetryAndEmptyState() {
        let app = launch(["--fixture", "fail-once"])
        title("We couldn’t get things ready.", app)
        capture("load-error", app)
        tapPrimary(app)
        ready(app)
        app.terminate()
        app.launchArguments = ["--fixture", "empty"]
        app.launch()
        title("The tables are waiting.", app)
        capture("empty-content", app)
        XCTAssertFalse(app.buttons["Start preview"].exists)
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
        title("A small team. A busy weekend.", app)
    }

    @MainActor
    func testLargestTextNavigation() {
        let app = launch(["-UIPreferredContentSizeCategoryName", "UICTContentSizeCategoryAccessibilityXXXL"])
        ready(app)
        tapPrimary(app)
        tapPrimary(app)
        tapPrimary(app)
        title("Give your team a plan.", app)
        let plan = app.buttons["plan-support_pickup"]
        reveal(plan, app)
        plan.tap()
        capture("planning-largest-text", app)
        tapPrimary(app)
        tapPrimary(app)
        title("Your team needs you.", app)
        let choice = app.buttons["choice-help_pickup"]
        reveal(choice, app)
        choice.tap()
        capture("decision-largest-text", app)
        tapPrimary(app)
        title("One rush. A little wiser.", app)
        tapPrimary(app)
        title("Small choices.\nA season of stories.", app)
        tapPrimary(app)
        ready(app)
    }

    @MainActor private func launch(_ arguments: [String] = []) -> XCUIApplication {
        let app = XCUIApplication(); app.launchArguments = arguments; app.launch(); return app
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
        title("A little place.\nA big first season.", app)
        reachable(app.buttons["primary-action"])
    }
    @MainActor private func reachable(_ element: XCUIElement) {
        let expectation = XCTNSPredicateExpectation(predicate: NSPredicate(format: "hittable == true"), object: element)
        XCTAssertEqual(XCTWaiter.wait(for: [expectation], timeout: 10), .completed)
    }
    @MainActor private func tapPrimary(_ app: XCUIApplication) {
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
        for _ in 0..<18 {
            if element.isHittable && element.frame.midY < app.buttons["primary-action"].frame.minY { return }
            app.swipeUp()
        }
        XCTAssertTrue(element.isHittable)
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
