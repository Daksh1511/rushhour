import XCTest
import UIKit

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
            if i == 0 { room(app); mark("decision", seconds: 5) }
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
    @MainActor private func room(_ app: XCUIApplication) {
        let caption = app.descendants(matching: .any).matching(identifier: "app-restaurant-caption").firstMatch
        let loaded = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: caption)
        XCTAssertEqual(XCTWaiter.wait(for: [loaded], timeout: 40), .completed)
        // Record only when the live viewport actually contains the scene.
        let viewport = app.descendants(matching: .any).matching(identifier: "restaurant-viewport").firstMatch
        for _ in 0..<20 {
            let shot = XCUIScreen.main.screenshot()
            if viewport.exists, let image = shot.image.cgImage {
                let frame = viewport.frame.insetBy(dx: viewport.frame.width * 0.2, dy: viewport.frame.height * 0.2)
                let scale = CGFloat(image.width) / app.frame.width
                if let crop = image.cropping(to: CGRect(x: frame.minX * scale, y: frame.minY * scale, width: frame.width * scale, height: frame.height * scale)) {
                    var pixels = [UInt8](repeating: 0, count: 32 * 32)
                    let drawn = pixels.withUnsafeMutableBytes { storage -> Bool in
                        guard let context = CGContext(data: storage.baseAddress, width: 32, height: 32, bitsPerComponent: 8, bytesPerRow: 32, space: CGColorSpaceCreateDeviceGray(), bitmapInfo: 0) else { return false }
                        context.draw(crop, in: CGRect(x: 0, y: 0, width: 32, height: 32)); return true
                    }
                    let ordered = pixels.sorted()
                    if drawn && Int(ordered[921]) - Int(ordered[102]) > 25 { return }
                }
            }
            Thread.sleep(forTimeInterval: 2)
        }
        XCTFail("The live restaurant did not render in time for the recording.")
    }
    @MainActor private func mark(_ name: String, seconds: Double) {
        Thread.sleep(forTimeInterval: 1.0) // Let the first visible frame settle before the retained segment.
        print("DEMO|\(name)|\(Date().timeIntervalSince1970)|\(seconds)")
        Thread.sleep(forTimeInterval: seconds)
    }
}
