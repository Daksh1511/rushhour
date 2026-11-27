import XCTest

/// Recording-only harness, appended to the existing UI-test source in a temporary checkout.
/// No app source or engine state is modified; every month is played through the UI.
final class DemoWalkthrough: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }
    @MainActor func testRecord() {
        let app = XCUIApplication(); app.launchArguments = ["--memory-only"]; app.launch()
        XCTAssertTrue(app.buttons["primary-action"].waitForExistence(timeout: 20))
        room(app); mark("welcome", seconds: 5)
        primary(app)
        for (i, month) in ["October", "November", "December", "January"].enumerated() {
            XCTAssertTrue(app.staticTexts["\(month.uppercased()) · YOUR RESTAURANT"].waitForExistence(timeout: 10))
            mark("\(month)-intro", seconds: i == 0 ? 4 : 3)
            primary(app)
            if i == 0 { mark("forecast", seconds: 4) }
            primary(app)
            let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
            if i == 0 { mark("planning", seconds: 4) }
            primary(app)
            room(app)
            if i == 0 { mark("service", seconds: 8) }
            primary(app)
            if i == 0 { mark("decision", seconds: 5) }
            let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap()
            if i == 0 { mark("choice", seconds: 4) }
            primary(app)
            room(app)
            if i == 0 { mark("feedback", seconds: 6) }
            primary(app)
            mark("\(month)-review", seconds: i == 0 ? 5 : 3)
            primary(app)
        }
        XCTAssertTrue(app.staticTexts["A habit of helping"].waitForExistence(timeout: 10))
        let cash = app.staticTexts["final-cash"]; reveal(cash, app)
        XCTAssertTrue(cash.label.replacingOccurrences(of: ",", with: "").contains("5480"))
        mark("results", seconds: 7)
        app.swipeUp(); mark("monthly-results", seconds: 4)
    }
    @MainActor private func primary(_ app: XCUIApplication) {
        let stable = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in app.buttons.matching(identifier: "primary-action").count == 1 }, object: nil)
        XCTAssertEqual(XCTWaiter.wait(for: [stable], timeout: 10), .completed)
        let button = app.buttons["primary-action"]
        XCTAssertTrue(button.isEnabled); button.tap()
    }
    @MainActor private func reveal(_ element: XCUIElement, _ app: XCUIApplication) {
        for _ in 0..<12 {
            if element.isHittable && element.frame.midY < app.buttons["primary-action"].frame.minY { return }
            app.swipeUp()
        }
        XCTAssertTrue(element.isHittable)
    }
    @MainActor private func room(_ app: XCUIApplication) {
        let caption = app.descendants(matching: .any).matching(identifier: "app-restaurant-caption").firstMatch
        let loaded = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: caption)
        XCTAssertEqual(XCTWaiter.wait(for: [loaded], timeout: 40), .completed)
        Thread.sleep(forTimeInterval: 6) // Ready precedes the first rendered Metal frames on this simulator.
    }
    @MainActor private func mark(_ name: String, seconds: Double) {
        Thread.sleep(forTimeInterval: 1.0) // Let the first visible frame settle before the retained segment.
        print("DEMO|\(name)|\(Date().timeIntervalSince1970)|\(seconds)")
        Thread.sleep(forTimeInterval: seconds)
    }
}
