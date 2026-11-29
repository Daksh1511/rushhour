# Open RushHour in Xcode

## Run the campaign

1. Open `APP/ios/RushHour.xcodeproj` in Xcode. The folder is already initialized.
2. Choose the **RushHour** scheme and an **iPhone simulator**, such as iPhone 18 Pro.
3. Click **Run ▶** or press **Command-R**. Command-B builds without launching.

All models are bundled. No npm, CocoaPods, account configuration or Blender step is required for guest play. Xcode resolves the Supabase Swift package on the first build. The first simulator boot or shader load may take longer than subsequent launches. If the selected destination is a real phone, switch to a simulator for the simplest first run.

For a physical iPhone later, select the RushHour target, **Signing & Capabilities**, then your own development team. Connect and trust the phone and follow Xcode's device setup. The repository intentionally contains no personal team ID, signing certificate or provisioning profile.

## T07 current campaign

Use **Start season** to play October through January. Select a plan, hear Sam’s request, select and confirm a reply, read feedback and review, then advance to the next month. January shows authored results. **Continue season** resumes your saved campaign; reopening restores the last saved screen. **Start a new season** keeps the completed run in History. T09 also saves pending selections and movement preferences locally. See [local-save recovery and limits](LOCAL_SAVES.md). [Navigation](NAVIGATION.md) documents Back/commit behavior; [T07 evidence](evidence/T07/validation.json) records checks. Earlier T01–T06 notes below describe historical milestones.

## T04 current cast and food

The room now shows Sam in a vest/shirt, two distinct customers, burgers/fries/pizza, plates, a takeaway bag and a frappe. Four existing furniture assets are retained. Nineteen USDZ files are bundled and three old construction-worker files are retired. Xcode needs no asset conversion; it automatically resolves the pinned Swift package on first build.

In Debug Settings → Open design preview → Preview, test Idle / Walk / Sit and three/six actors. The Scene check lists loaded assets and cast count. `AssetTests` automates these controls, pause/resume and reload. See [asset selection](ASSET_SELECTION.md) and [T04 evidence](evidence/T04/validation.json). Historical T01–T03 evidence below describes those checkpoints, not the current asset count.

## T03 app navigation

The default app now opens the welcome screen. Use **Start preview** to follow scenario → forecast → plan → service → decision → review → results. Select a plan and reply to enable their continue buttons. Native Back preserves selections; a fresh Start preview clears them. History and Settings are in the welcome toolbar. Settings includes a temporary movement preference and asset credits.

This is one sample October walkthrough. Results are a layout preview, and History remains empty. No four-month simulation, score, or local saving is implied. Debug builds retain the earlier scene experiment under Settings → Open design preview.

`RushHourUITests/NavigationTests.swift` verifies route/back behavior, selections, loading/empty/error recovery, scene retry, and largest-text navigation. The existing composition tests explicitly launch `--design-preview`. Use Command-U in Xcode or the build command below with `test` in place of `build`. Current evidence: [T03 validation](evidence/T03/validation.json); [navigation guide](NAVIGATION.md).

## T02 composition checkpoint (retained design preview)

The T02 native SwiftUI preview opened on a welcome screen. Tap **Step inside**, then **Hear Sam’s request**, and choose either reply to see distinct sample dialogue. The real 3D room uses Kenney furniture and an animated textured worker. **Preview** opens a sheet with Idle / Walk / Sit, originally one/six characters, pause/resume, scene diagnostics and reload. T04 changes the default cast to three.

This is a design preview. The dialogue does not score or save choices; onboarding, monthly campaign decisions, results and local saves are not implemented yet. This historical design checkpoint used a construction-worker test asset; T04 replaces it with the current restaurant cast. Six actors use simple preview paths and can overlap; collision-free service choreography belongs to T08. Sit loads its original clip, but final chair/contact alignment remains polish work.

## Environment and reproducible build

Tested November 17, 2026 with Xcode 27.2 (27B52), Swift 6.4.2 compiler in Swift 5 language mode, iOS 27.2 SDK/runtime and iPhone 18 Pro simulator. Minimum deployment target is iOS 18. Earlier runtimes are not yet tested. The app is iPhone-only and portrait, with light appearance.

From `APP`:

```sh
xcodebuild -project ios/RushHour.xcodeproj -scheme RushHour \
  -configuration Debug -destination 'platform=iOS Simulator,name=iPhone 18 Pro' \
  -derivedDataPath /tmp/rushhour-build build
python3 tools/convert_native_assets.py --check
```

Use a simulator installed on your Mac if that named device is unavailable. The shared scheme includes `RushHourUITests`. In Xcode, **Command-U** runs the UI test target on the selected simulator, including long-running and known-failing checks; select individual tests in the Test navigator for focused runs. From `APP`, change the build command's final `build` to `test` to run the full target from the terminal. It includes campaign, persistence, accessibility and preview tests; the ten-minute service test is deliberately long, and first-frame checks may still fail on simulator.

## T02 portrait checks

Final test results, device sizes, frame measurements and screenshot hashes are in [validation.json](evidence/T02/validation.json). See [welcome](evidence/T02/iphone-17e-welcome.png), [service](evidence/T02/iphone-17e-service.png), [decision choices](evidence/T02/iphone-17e-decision-choices.png) and [largest text](evidence/T02/iphone-17e-welcome-largest-text.png). The original T01 evidence below remains historical. T02 keeps all seven USDZ files unchanged and adds no external runtime dependency.

## Asset authoring, optional

`python3 tools/convert_native_assets.py` converts the curated source copies using `/usr/bin/usdcat`, `usdzip` and `usdchecker`. It requires Apple's macOS USD tools with GLB import support; the checked-in outputs were produced with Apple USD Tools 0.25.2. Ordinary builds never invoke it. The source clips are selected explicitly, external palette paths are resolved and each package passes `usdchecker`. The output manifest records every source/output hash and texture.

Use `--check` for fast integrity verification without conversion. If adding a new asset, copy only needed source files, retain the notice and update both asset/animation registers and the session change record.

## T01 evidence and open gate

| Check | Result on November 17 |
| --- | --- |
| Native build | Passed for simulator after removing an unsupported ARView pause property |
| Standalone copy | Passed from `/tmp/rushhour-standalone-check/ios` without parent packs or signing overrides |
| USDZ compliance | All seven packages passed usdchecker |
| Source/output hashes | Seven outputs and source/texture hashes passed integrity check |
| Runtime load | All clips available; one actor has 23 model parts, six have 33 |
| UI behavior | Idle/Walk/Sit selection, one/six toggle, pause/resume, reload and one Home-screen background/resume cycle observed |
| Visual check | Kenney palette texture and room geometry visible; fixed portrait composition |
| Simulator frame samples | 60 FPS at rest/steady samples; transient 23–57 FPS samples around changes/recording. This is update cadence, not a sustained benchmark |
| Physical iPhone, ten-minute memory/performance | Not run: no physical device connected |
| Full accessibility, recovery faults, repeated teardown | Not run; retain as explicit next checks |

Screenshot: [simulator preview](evidence/T01/simulator-preview.png). A local screen recording is retained at `APP/artifacts/local/T01-walk-simulator.mp4` (ignored by Git to avoid a large binary). The recording is simulator evidence only. The screenshot includes the actual app, not a generated mockup.

T01's simulator deliverable is usable. Its physical-device gate is still open; T02 portrait design can proceed independently.

For optional account configuration see [account setup](ACCOUNT_SETUP.md). With no Supabase project the app builds and offers guest play; provider sign-in is unavailable. A real iPhone still needs signing and device validation.

On November 28, the project Debug configuration was set to build the selected simulator architecture, and Xcode Run was observed launching on iPhone 18 Pro after an earlier Supabase architecture mismatch. Select an installed iPhone simulator and the RushHour scheme before running.
