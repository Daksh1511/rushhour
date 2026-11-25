import XCTest

final class AssetTests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    @MainActor
    func testCuratedCastPropsAndClips() {
        let app = XCUIApplication()
        app.launchArguments = ["--design-preview"]
        app.launch()
        waitForRoom(app)
        capture("cast-idle")
        openControls(app)
        let audit = app.staticTexts["asset-audit"]
        reveal(audit, app)
        XCTAssertEqual(audit.label, "19 models · 3 characters · 6 food props")
        XCTAssertEqual(app.staticTexts["actor-audit"].label, "3 active characters")
        capture("asset-audit")
        app.buttons["Done"].tap()

        choose("Walk", app)
        capture("cast-walk")
        openControls(app)
        let crowd = app.switches["cast-toggle"]
        reveal(crowd, app)
        crowd.coordinate(withNormalizedOffset: CGVector(dx: 0.9, dy: 0.5)).tap()
        let count = app.staticTexts["actor-audit"]
        reveal(count, app)
        let six = XCTNSPredicateExpectation(predicate: NSPredicate(format: "label == %@", "6 active characters"), object: count)
        XCTAssertEqual(XCTWaiter.wait(for: [six], timeout: 5), .completed)
        app.buttons["Done"].tap()
        capture("six-character-walk")

        openControls(app)
        let pause = app.buttons["Pause animation"]
        reveal(pause, app, down: true)
        pause.tap()
        XCTAssertTrue(app.buttons["Resume animation"].exists)
        app.buttons["Resume animation"].tap()
        reveal(crowd, app)
        crowd.coordinate(withNormalizedOffset: CGVector(dx: 0.9, dy: 0.5)).tap()
        app.buttons["Done"].tap()
        choose("Sit", app)
        capture("cast-sit")
        openControls(app)
        let reload = app.buttons["Reload scene"]
        reveal(reload, app)
        reload.tap()
        app.buttons["Done"].tap()
        waitForRoom(app)
        capture("cast-reloaded")
    }

    @MainActor private func waitForRoom(_ app: XCUIApplication) {
        let caption = app.descendants(matching: .any).matching(identifier: "restaurant-caption").firstMatch
        XCTAssertTrue(caption.waitForExistence(timeout: 20))
        let loaded = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: caption)
        XCTAssertEqual(XCTWaiter.wait(for: [loaded], timeout: 40), .completed)
        let ready = XCTNSPredicateExpectation(predicate: NSPredicate(format: "hittable == true"), object: app.buttons["Open design preview controls"])
        XCTAssertEqual(XCTWaiter.wait(for: [ready], timeout: 10), .completed)
    }
    @MainActor private func openControls(_ app: XCUIApplication) {
        app.buttons["Open design preview controls"].tap()
        XCTAssertTrue(app.navigationBars["Preview controls"].waitForExistence(timeout: 5))
    }
    @MainActor private func choose(_ mode: String, _ app: XCUIApplication) {
        openControls(app)
        let picker = app.buttons["motion-picker"]
        reveal(picker, app, down: true)
        picker.tap()
        app.buttons[mode].tap()
        app.buttons["Done"].tap()
    }
    @MainActor private func reveal(_ element: XCUIElement, _ app: XCUIApplication, down: Bool = false) {
        for _ in 0..<8 {
            if element.isHittable { return }
            if down { app.swipeDown() } else { app.swipeUp() }
        }
        XCTAssertTrue(element.isHittable)
    }
    @MainActor private func capture(_ name: String) {
        let image = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        image.name = name; image.lifetime = .keepAlways; add(image)
    }
}
