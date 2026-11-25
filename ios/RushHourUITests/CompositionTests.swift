import XCTest

final class CompositionTests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    @MainActor
    func testPreviewJourneyAndDecision() throws {
        let app = XCUIApplication()
        app.launchArguments.append("--design-preview")
        app.launch()
        waitForRestaurant(app)
        waitForAction(app.buttons["Step inside"], in: app)
        capture("welcome")
        let enter = app.buttons["Step inside"]
        XCTAssertTrue(enter.isHittable)
        enter.tap()
        XCTAssertTrue(app.staticTexts["The lunch rush is on."].waitForExistence(timeout: 5))
        capture("service")
        app.buttons["Hear Sam’s request"].tap()
        XCTAssertTrue(app.staticTexts["Your team needs you."].waitForExistence(timeout: 5))
        capture("decision-top")
        let reply = app.buttons.containing(.staticText, identifier: "I’ll help at pickup").firstMatch
        scrollTo(reply, in: app)
        capture("decision-choices")
        reply.tap()
        let response = app.staticTexts["“Thanks. I’ll sort the orders while you hand them out.”"]
        scrollTo(response, in: app)
        XCTAssertTrue(response.exists)
        app.buttons["Hear Sam’s request"].tap()
        let alternate = app.buttons.containing(.staticText, identifier: "Let’s keep our stations").firstMatch
        scrollTo(alternate, in: app)
        alternate.tap()
        XCTAssertTrue(app.staticTexts["“Okay. I’ll call out if the pickup queue gets longer.”"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testLargestTextKeepsActionsReachable() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-UIPreferredContentSizeCategoryName", "UICTContentSizeCategoryAccessibilityXXXL"]
        app.launchArguments.append("--design-preview")
        app.launch()
        waitForRestaurant(app)
        waitForAction(app.buttons["Step inside"], in: app)
        XCTAssertTrue(app.buttons["Step inside"].isHittable)
        XCTAssertLessThanOrEqual(app.buttons["Step inside"].frame.maxY, app.frame.maxY - 16)
        capture("welcome-largest-text")
        app.buttons["Step inside"].tap()
        XCTAssertTrue(app.buttons["Hear Sam’s request"].isHittable)
        app.buttons["Hear Sam’s request"].tap()
        let reply = app.buttons.containing(.staticText, identifier: "I’ll help at pickup").firstMatch
        scrollTo(reply, in: app)
        capture("decision-largest-text")
        reply.tap()
        XCTAssertTrue(app.buttons["Hear Sam’s request"].isHittable)
    }

    @MainActor
    private func waitForAction(_ action: XCUIElement, in app: XCUIApplication) {
        // Model readiness can arrive before the simulator's foreground transition ends.
        XCTAssertTrue(app.wait(for: .runningForeground, timeout: 10))
        let reachable = XCTNSPredicateExpectation(predicate: NSPredicate(format: "hittable == true"), object: action)
        let result = XCTWaiter.wait(for: [reachable], timeout: 10)
        if result != .completed { capture("unreachable-primary-action") }
        XCTAssertEqual(result, .completed)
    }

    @MainActor
    private func waitForRestaurant(_ app: XCUIApplication) {
        let caption = app.descendants(matching: .any).matching(identifier: "restaurant-caption").firstMatch
        XCTAssertTrue(caption.waitForExistence(timeout: 20))
        let loaded = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: caption)
        XCTAssertEqual(XCTWaiter.wait(for: [loaded], timeout: 30), .completed)
    }

    @MainActor
    private func scrollTo(_ element: XCUIElement, in app: XCUIApplication) {
        for _ in 0..<10 {
            if element.isHittable { return }
            app.swipeUp()
        }
        XCTAssertTrue(element.isHittable)
    }

    @MainActor
    private func capture(_ name: String) {
        let attachment = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        let app = XCUIApplication()
        let bounds = app.frame
        let button = app.buttons["Step inside"].exists ? app.buttons["Step inside"] : app.buttons["Hear Sam’s request"]
        var metrics = "screen=\(bounds)"
        if app.statusBars.firstMatch.exists { metrics += " statusBar=\(app.statusBars.firstMatch.frame)" }
        else { metrics += " statusBar=not-exposed-to-app" }
        if button.exists { metrics += " primaryAction=\(button.frame)" }
        let report = XCTAttachment(string: metrics)
        report.name = name + "-layout"
        report.lifetime = .keepAlways
        add(report)
    }
}
