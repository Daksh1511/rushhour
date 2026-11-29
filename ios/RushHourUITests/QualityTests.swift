import XCTest
import UIKit

/// Simulator gates. These do not certify physical-device FPS or VoiceOver navigation.
final class QualityTests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    /// Keep the scenario navigation controls large enough for the system hit-area audit.
    @MainActor func testScenarioHitRegionAudit() throws {
        let app = launch(); room(app); primary(app)
        try app.performAccessibilityAudit(for: .hitRegion)
        app.buttons["Settings"].tap()
        XCTAssertTrue(app.switches["movement-toggle"].waitForExistence(timeout: 10))
    }

    @MainActor func testCampaignControlAudits() throws {
        let app = launch(); room(app)
        func audit(_ screen: String) throws {
            print("T10_AUDIT " + screen)
            try app.performAccessibilityAudit(for: [.sufficientElementDescription, .trait])
        }
        try audit("welcome")
        primary(app); try audit("scenario")
        primary(app); try audit("forecast")
        primary(app); try audit("planning")
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
        primary(app); room(app); try audit("service")
        primary(app); room(app); try audit("decision")
        let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap()
        primary(app); room(app); try audit("feedback")
        primary(app); try audit("review")
        for _ in 0..<3 {
            primary(app); primary(app); primary(app)
            let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
            primary(app); primary(app)
            let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap()
            primary(app); primary(app)
        }
        primary(app); try audit("results")
    }

    @MainActor func testSettledCampaignControlAudits() throws {
        let app = launch(); room(app)
        func audit(_ screen: String) throws {
            print("T10_AUDIT " + screen)
            // This samples settled screens; the separate transition finding remains open.
            Thread.sleep(forTimeInterval: 3)
            try app.performAccessibilityAudit(for: [.hitRegion, .sufficientElementDescription, .trait])
        }
        try audit("welcome")
        primary(app); try audit("scenario")
        primary(app); try audit("forecast")
        primary(app); try audit("planning")
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
        primary(app); room(app); try audit("service")
        primary(app); room(app); try audit("decision")
        let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap()
        primary(app); room(app); try audit("feedback")
        primary(app); try audit("review")
        for _ in 0..<3 {
            primary(app); primary(app); primary(app)
            let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
            primary(app); primary(app)
            let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap()
            primary(app); primary(app)
        }
        primary(app); try audit("results")
    }

    @MainActor func testRenderedFramesAndRepeatedEntry() {
        let app = launch()
        room(app); captureRoom("welcome-first-ready", app)
        primary(app); primary(app); primary(app)
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
        for index in 0..<5 {
            primary(app); room(app); captureRoom("service-first-ready-\(index)", app)
            app.navigationBars.buttons.element(boundBy: 0).tap()
            XCTAssertTrue(app.staticTexts["Give your team a plan."].waitForExistence(timeout: 10))
        }
        primary(app); room(app); primary(app); room(app)
        captureRoom("speaker-first-ready", app)
        let choice = app.buttons["choice-help_pickup"]; reveal(choice, app); choice.tap(); primary(app)
        room(app); captureRoom("feedback-first-ready", app)
    }

    /// Complements the strict first-frame check; does not establish readiness at load time.
    @MainActor func testServiceEventuallyRendersAfterReentry() {
        let app = launch(); room(app)
        primary(app); primary(app); primary(app)
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap()
        for index in 0..<3 {
            primary(app); room(app)
            Thread.sleep(forTimeInterval: 10)
            captureRoom("service-eventual-\(index)", app)
            app.navigationBars.buttons.element(boundBy: 0).tap()
            XCTAssertTrue(app.staticTexts["Give your team a plan."].waitForExistence(timeout: 10))
        }
    }

    @MainActor func testWelcomeAndSettingsControlAccessibility() throws {
        let app = launch(); room(app)
        // Bring the lower story card clear of the pinned action before auditing its text.
        // The audit otherwise measures its intentionally occluded pixels under the footer.
        try auditControls(app)
        app.swipeUp()
        try auditControls(app)
        app.buttons["Settings"].tap()
        XCTAssertTrue(app.switches["movement-toggle"].waitForExistence(timeout: 10))
        try auditControls(app)
        capture("settings-audit")
    }

    @MainActor func testLargestTextSceneRecovery() throws {
        let app = launch(["--scene-failure", "-UIPreferredContentSizeCategoryName", "UICTContentSizeCategoryAccessibilityXXXL"])
        let retry = app.buttons["Reload restaurant"]
        XCTAssertTrue(retry.waitForExistence(timeout: 30)); reveal(retry, app)
        capture("largest-text-scene-error")
        try auditControls(app, types: [.hitRegion, .sufficientElementDescription, .trait])
        retry.tap(); room(app); capture("largest-text-recovered")
        primary(app)
        XCTAssertTrue(app.staticTexts["Opening weekend"].waitForExistence(timeout: 10))
    }

    /// Strict audit of the initially visible welcome screen only; full campaign
    /// accessibility and VoiceOver coverage are separate gates.
    @MainActor func testFullTextAccessibilityAudit() throws {
        let app = launch(); room(app)
        try app.performAccessibilityAudit(for: [.contrast, .textClipped, .dynamicType])
    }

    @MainActor func testWelcomeTextClipping() throws {
        let app = launch(); room(app)
        try app.performAccessibilityAudit(for: .textClipped)
        app.swipeUp()
        try app.performAccessibilityAudit(for: .textClipped)
    }

    @MainActor func testTenMinuteServiceSession() {
        let app = launch(); room(app)
        primary(app); primary(app); primary(app)
        let plan = app.buttons["plan-support_pickup"]; reveal(plan, app); plan.tap(); primary(app); room(app)
        let started = Date()
        print("T10_SOAK_START \(started.timeIntervalSince1970)")
        for index in 1...20 {
            Thread.sleep(forTimeInterval: 30)
            XCTAssertEqual(app.state, .runningForeground)
            XCTAssertTrue(app.staticTexts["service-summary"].exists)
            XCTAssertFalse(app.buttons["Reload restaurant"].exists)
            print("T10_SOAK_SAMPLE \(index) elapsed=\(Date().timeIntervalSince(started))")
        }
        XCTAssertGreaterThanOrEqual(Date().timeIntervalSince(started), 600)
        capture("service-ten-minutes")
        XCUIDevice.shared.press(.home)
        app.activate(); room(app)
        primary(app)
        XCTAssertTrue(app.staticTexts["Sam · Your shift lead"].waitForExistence(timeout: 20))
        print("T10_SOAK_END \(Date().timeIntervalSince1970)")
    }

    @MainActor private func auditControls(_ app: XCUIApplication, types: XCUIAccessibilityAuditType = [.hitRegion, .sufficientElementDescription, .trait]) throws {
        try app.performAccessibilityAudit(for: types)
    }

    @MainActor private func launch(_ extra: [String] = []) -> XCUIApplication {
        let app = XCUIApplication(); app.launchArguments = ["--memory-only", "-rushhour.game.brain", "scripted"] + extra; app.launch(); return app
    }
    @MainActor private func room(_ app: XCUIApplication) {
        let captions = app.descendants(matching: .any).matching(identifier: "app-restaurant-caption")
        let settled = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in captions.count == 1 }, object: nil)
        XCTAssertEqual(XCTWaiter.wait(for: [settled], timeout: 15), .completed)
        let caption = captions.firstMatch
        let ready = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", "Ready"), object: caption)
        XCTAssertEqual(XCTWaiter.wait(for: [ready], timeout: 45), .completed)
        XCTAssertFalse(app.buttons["Reload restaurant"].exists)
        // Capture immediately: no extra sleep may hide an early Ready signal.
    }
    @MainActor private func primary(_ app: XCUIApplication) {
        let settled = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in
            app.buttons.matching(identifier: "primary-action").count == 1 && app.buttons["primary-action"].isHittable
        }, object: nil)
        XCTAssertEqual(XCTWaiter.wait(for: [settled], timeout: 15), .completed)
        XCTAssertTrue(app.buttons["primary-action"].isEnabled); app.buttons["primary-action"].tap()
    }
    @MainActor private func reveal(_ element: XCUIElement, _ app: XCUIApplication) {
        for _ in 0..<18 {
            let top = app.navigationBars.firstMatch.frame.maxY + 8
            if element.isHittable && element.frame.minY >= top && element.frame.maxY < app.buttons["primary-action"].frame.minY - 12 { return }
            let start = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.55))
            let end = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: element.frame.minY < top ? 0.70 : 0.40))
            start.press(forDuration: 0.05, thenDragTo: end)
        }
        XCTAssertTrue(element.isHittable)
    }
    @MainActor private func captureRoom(_ name: String, _ app: XCUIApplication) {
        // Inspect the displayed viewport, independently of the ARView snapshot readiness probe.
        // Inset excludes rounded corners, caption and loading text at the viewport edges.
        let shot = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: shot)
        attachment.name = "quality-" + name; attachment.lifetime = .keepAlways; add(attachment)
        let viewport = app.descendants(matching: .any).matching(identifier: "restaurant-viewport").firstMatch
        XCTAssertTrue(viewport.exists)
        let frame = viewport.frame.insetBy(dx: viewport.frame.width * 0.2, dy: viewport.frame.height * 0.2)
        guard let image = shot.image.cgImage else { XCTFail("No screen image"); return }
        let scale = CGFloat(image.width) / app.frame.width
        guard let crop = image.cropping(to: CGRect(x: frame.minX * scale, y: frame.minY * scale,
            width: frame.width * scale, height: frame.height * scale)) else { XCTFail("No viewport crop"); return }
        var pixels = [UInt8](repeating: 0, count: 32 * 32)
        let drawn = pixels.withUnsafeMutableBytes { storage -> Bool in
            guard let context = CGContext(data: storage.baseAddress, width: 32, height: 32, bitsPerComponent: 8,
                bytesPerRow: 32, space: CGColorSpaceCreateDeviceGray(), bitmapInfo: 0) else { return false }
            context.draw(crop, in: CGRect(x: 0, y: 0, width: 32, height: 32)); return true
        }
        XCTAssertTrue(drawn)
        let ordered = pixels.sorted()
        XCTAssertGreaterThan(Int(ordered[921]) - Int(ordered[102]), 25, "Ready viewport is blank or lacks expected room contrast: \(name)")
    }

    @MainActor private func capture(_ name: String) {
        let picture = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        picture.name = "quality-" + name; picture.lifetime = .keepAlways; add(picture)
    }
}
