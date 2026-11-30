# T10 simulator QA checkpoint

The iPhone 17e simulator used Xcode 27.2 (27B52), iOS 27.2. The app's scene error card now expands to fit large text; [a screenshot](evidence/T10/large-text-error-simulator.png) shows the retry text wrapping at accessibility XXXL. The card is scrollable and the retry action recovered in the test. The existing scripted campaign, assets and animations remain unchanged.

The test target includes `QualityTests`: `testRenderedFramesAndRepeatedEntry` takes immediate screenshots and checks visible viewport pixels through five service re-entries; `testFullTextAccessibilityAudit` runs the strict text audit; `testTenMinuteServiceSession` is available for a sustained check. Run individual methods from Xcode's Test navigator, or use `xcodebuild test -project ios/RushHour.xcodeproj -scheme RushHour -destination 'platform=iOS Simulator,name=iPhone 17e' -only-testing:RushHourUITests/QualityTests/testRenderedFramesAndRepeatedEntry`.

## Initial open findings (historical)

- A rendered-snapshot readiness experiment still produced a blank live scene at Ready after service re-entry. It was removed rather than shipped. The original loader still reports model readiness before the live view is guaranteed visible. The pixel assertion remains to reproduce and verify a future fix. The failed experiment is documented in the change record.
- Strict accessibility text auditing reported clipped uppercase text and the large welcome title. The audit also found text underneath the pinned footer. Fix and rerun without suppressing findings; manually check VoiceOver throughout the campaign.
- The ten-minute service test, large-iPhone checks for this change, true offline test, system Reduce Motion, iOS 18, physical iPhone frame rate, GPU/memory, thermal and storage pressure remain unverified in this checkpoint. Simulator results do not establish device performance.

The separate control audit checks hit regions, element descriptions and traits at welcome, scrolled welcome, settings and the large-text error. It is not a complete accessibility certification. See [Apple's accessibility audit guidance](https://developer.apple.com/documentation/accessibility/performing-accessibility-audits-for-your-app).

## Follow-up reproduction, November 27

The committed build reproduced both failures on iPhone 17e / iOS 27.2: `testFullTextAccessibilityAudit` reported a clipped welcome title, and `testRenderedFramesAndRepeatedEntry` saw a blank viewport on service re-entry 2. A temporary six-second wait after loading still failed on service entry 0. Adding a readiness reset on attach/detach to that wait still failed on entry 2 and produced a SwiftUI publishing-during-view-update warning. Neither experiment was retained in the app. A timer and RealityKit snapshot are insufficient evidence that the live view has presented. Next investigation should trace view/controller identity and actual presentation lifecycle without publishing during view updates, and independently inspect the strict text audit at multiple scroll positions.

## Text clipping follow-up

A diagnostic audit at the initial and two scrolled positions reported the welcome title and the October–January label as clipped. Removing the forced title line break and uppercase-label letter spacing removed those clipping findings. The unfiltered `.textClipped` audit passed at the top and after scrolling on iPhone 17e / iOS 27.2; largest-text navigation also passed. The diagnostic collector acknowledged findings only to enumerate them and is not shipped as a passing strict audit. Contrast findings remained at scroll boundaries beneath navigation/footer chrome, so the existing full strict audit and VoiceOver review remain open. The intermittent blank 3D frame is also unchanged.

## Live-frame timing follow-up

A diagnostic run captured the actual iPhone 17e simulator viewport at model Ready, three seconds later, and ten seconds later over five service entries. Four were blank at Ready; three were still blank at three seconds; all five showed room contrast at the ten-second capture in that run. Sam and feedback were blank at their immediate captures. This diagnostic deliberately recorded values instead of asserting the first-frame gate, so its passing process exit is not a first-frame pass.

A separate strict test, `QualityTests/testServiceEventuallyRendersAfterReentry`, failed: the third service entry was still blank after a ten-second wait. This rules out a fixed ten-second wait as a reliable fix. The test is retained as a failing regression check alongside the original immediate-frame test. Both failures remain open; investigate actual view presentation and renderer lifecycle, not a timer. No application code changed in this follow-up.

## Offscreen-view cleanup experiment

A temporary version removed each `ARView` when its restaurant screen disappeared and cleared retained scene entities on teardown. On iPhone 17e / iOS 27.2 the immediate-render test still failed at the first service entry; the three-entry ten-second check passed once. Because the original build failed that check previously and a single pass cannot establish a fix, the temporary change was discarded. This experiment does not establish whether offscreen 3D views contribute to resource usage. The early-Ready and intermittent display issues remain open.

## Rendering-effects experiment

A temporary build disabled HDR, motion blur, depth of field and grounding shadows via RealityKit render options. On iPhone 17e / iOS 27.2, the immediate-frame test still failed on the first service entry. The three-entry ten-second check passed once; previous failure and varying timings mean this is not proof of a reliable fix or performance improvement. The temporary settings were discarded, preserving the existing visual appearance. Apple describes the options and recommends measuring their cost on supported devices in its [RealityKit render options documentation](https://developer.apple.com/documentation/realitykit/arview/renderoptions-swift.property). The actual display-readiness issue remains open.

## November 28 service session and GPU signal

The committed app passed `QualityTests/testTenMinuteServiceSession` on the iPhone 17e simulator: 20 checks over 603.2 seconds, one Home-screen return, and navigation to Sam. The [final screenshot](evidence/T10/iphone-17e-service-ten-minutes.png) and a mid-session capture showed the rendered room at those instants. [Measurements](evidence/T10/service-soak-2026-11-28.json) contain sampled simulator-process host RSS and source revision. The test checks foreground state, summary presence and absence of a reload error; it does not prove continuous animation, screen pixels at every sample, FPS, real-device memory or leak freedom.

A separate temporary build waited for three completed GPU command buffers after scene assembly, using RealityKit’s post-process callback and a pass-through frame copy. The immediate-frame test still failed on the first service entry; the ten-second re-entry test passed once. The temporary experiment also produced a Swift concurrency warning and was discarded. A completed GPU command alone is not proof that the live view has displayed the frame. See Apple’s [render callback documentation](https://developer.apple.com/documentation/realitykit/arview/rendercallbacks-swift.property). The early-Ready defect remains open.

## Large-iPhone campaign and recovery

On November 28, five selected checks passed on the iPhone 18 Pro Max simulator (iOS 27.2): a complete four-month authored path and result, largest-text navigation, scene failure and retry at largest text, welcome text clipping at two scroll positions, and isolated unavailable-storage/saved-movement recovery. See [validation](evidence/T10/large-iphone-qa-2026-11-28.json), [largest-text decision](evidence/T10/iphone-18-pro-max-decision-largest-text.png), [scene error](evidence/T10/iphone-18-pro-max-scene-error-largest-text.png), and [season result](evidence/T10/iphone-18-pro-max-season-result.png). At large text the interface scrolls; these captures show selected positions, not every position. The immediate blank-frame defect, full contrast/VoiceOver audit and real-device performance remain open. A static source scan found no direct networking/sign-in API use, but network-disabled launch and play were not tested.

## Post-integration simulator checks, November 28

The owner asked to defer the intermittent simulator first-frame blank issue; neither its cause nor real-iPhone behavior is proven. After the scenario, restart and account UI changes, sampled iPhone simulator checks passed for 3D service/feedback, service choreography, movement-off dialogue, background return, guest entry, situation/restart, bundled notices and large-text error recovery. The strict text audit passed on the welcome screen at its initial position, with a separate welcome clipping check after scrolling; this does not cover full VoiceOver or contrast across all screens. Live account-provider checks, actual offline behavior and physical device tests remain open.

## Additional sign-in and accessibility checks

On November 28, an iPhone 18 Pro simulator running iOS 27.2 requested a real email sign-in link for the project owner. The app displayed its link-sent message, and the owner later confirmed the email arrived. Opening the link in the requesting simulator, callback, session restoration and sign-out remain unverified. The temporary test used in-memory game state and no sign-in link or private email address is recorded here.

An automated campaign audit passed for sufficient element descriptions and traits at the initial positions of welcome, scenario, forecast, planning, service, decision, feedback, review and final results, following one scripted route. It does not establish VoiceOver navigation, every scroll position, every situation, or contrast. A separate strict hit-area audit passed welcome but failed on the scenario screen: XCTest reported a small `_UIButtonBarButton`; the Settings accessibility frame measured about 36 by 36 points. A trial 44-point SwiftUI label widened the measured area but its height remained about 36 points, so the trial was not applied; the exact flagged control and real-world impact remain to be confirmed. Full hit-area coverage remains open.

Only iOS 27.2 runtimes were installed when checked. The iOS 18 test, manual VoiceOver, actual network-disconnected behavior, full touch-area review and physical-device checks remain open. The owner asked to defer the known intermittent blank 3D frame.

A subsequent simulator session-restoration probe did not find a signed-in account. The owner clarified that the delivered link had not yet been opened, so the probe had no confirmed session as a precondition and does not establish a restore defect. Request a fresh link, complete sign-in on the same simulator, and then repeat restoration and sign-out checks.

The owner subsequently requested a fresh email and confirmed that opening its link in the simulator returned to RushHour with Settings showing Signed in. This is owner-reported confirmation; the owner also confirmed that the session remained signed in after closing and reopening the app. Sign-out, cancellation and real-device behavior remain unverified.

The owner also reported successful sign-out to guest mode with local game progress still available in the simulator. This is a user-observed result, not automated evidence of every save or multi-account case.

## Settings touch target and Xcode build

The Settings button now has a 48-point label frame with a plain button style. On iPhone 18 Pro / iOS 27.2, the strict scenario hit-area audit and a Settings navigation check passed. A smaller iPhone 17e test command exited successfully after running scenario/restart and hit-area checks, but its detailed result summary was not inspected because the inspection request was declined. These checks do not complete full VoiceOver or app-wide accessibility.

A Run attempt in Xcode initially failed because the Debug build tried incompatible simulator architectures for Supabase. Cleaning the build folder did not resolve it. Setting the Debug project to build the active architecture allowed Xcode Run to report RushHour running on iPhone 18 Pro. Release settings were not changed.

## Small-iPhone campaign touch-area audit, November 29

A strict campaign touch-area, sufficient-description and trait audit on an iPhone 17e simulator running iOS 27.2 initially failed during the transition into the opening scenario: the system reported a small `_UIButtonBarButton`. A diagnostic snapshot captured a transient small History element while the navigation transition was in progress. Three seconds later, the accessible Back and Settings frames measured 44 × 44 and 48 × 48 points respectively, and a focused scenario hit-area audit passed.

A separate audit that waited three seconds after each navigation before sampling passed on welcome, scenario, forecast, planning, service, decision, feedback, review and results along one scripted route. This does not clear the transition finding or establish actual VoiceOver behavior, every scroll position, contrast, offline behavior or physical-device performance. The owner asked to defer the intermittent blank first frame.

## Owner update: VoiceOver review

On November 29 the owner removed the manual VoiceOver test from the T10 checklist because it was not working on their Mac, and deferred the transient History-control finding. VoiceOver compatibility remains unverified; existing app accessibility behavior and automated checks are retained. This update supersedes historical checklist references above without changing earlier test results. Other T10 checks remain open, including visual accessibility, actual offline behavior, iOS 18 and physical-device performance.

## Owner-accepted T10 scope, November 29

The owner reports checking true offline launch and play, large text, contrast, touch targets across remaining screens, and the system Reduce Motion setting in the simulator. These are owner-reported checks; this record has no device, OS, steps or independent test artifacts for them. The owner removed iOS 18 and physical-iPhone performance, memory and storage checks from T10. Manual VoiceOver and the intermittent blank frame were already deferred. T10 is complete under this revised scope; these decisions do not establish compatibility, frame rate, memory behavior or storage performance on physical devices or iOS 18. Prior findings and test outcomes above remain historical evidence.
