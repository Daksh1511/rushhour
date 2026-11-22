# Open RushHour in Xcode

## Run the preview

1. Open `APP/ios/RushHour.xcodeproj` in Xcode. The folder is already initialized.
2. Choose the **RushHour** scheme and an **iPhone simulator**, such as iPhone 18 Pro.
3. Click **Run ▶** or press **Command-R**. Command-B builds without launching.

All models are bundled. No npm, CocoaPods, API key, account service or Blender step is required. The first simulator boot or shader load may take longer than subsequent launches. If the selected destination is a real phone, switch to a simulator for the simplest first run.

For a physical iPhone later, select the RushHour target, **Signing & Capabilities**, then your own development team. Connect and trust the phone and follow Xcode's device setup. The repository intentionally contains no personal team ID, signing certificate or provisioning profile.

## What this checkpoint does

The native SwiftUI screen shows a real RealityKit restaurant with Kenney furniture and a textured worker. Try **Idle**, **Walk**, **Sit**, pause/resume and **A busier restaurant** for six characters. Scroll to **Scene check** to inspect loaded clips, model count and update FPS, or reload the scene.

This is a scene experiment. Onboarding, monthly decisions, campaign results and local saves are not implemented yet. The construction worker is a clip/texture test asset; staff/customer art selection and restaurant polish follow in T02/T04. Six actors use simple preview paths and can overlap; collision-free service choreography belongs to T08. Sit loads its original clip, but final chair/contact alignment remains polish work.

## Environment and reproducible build

Tested November 17, 2026 with Xcode 27.2 (27B52), Swift 6.4.2 compiler in Swift 5 language mode, iOS 27.2 SDK/runtime and iPhone 18 Pro simulator. Minimum deployment target is iOS 18. Earlier runtimes are not yet tested. The app is iPhone-only and portrait, with light appearance.

From `APP`:

```sh
xcodebuild -project ios/RushHour.xcodeproj -scheme RushHour \
  -configuration Debug -destination 'platform=iOS Simulator,name=iPhone 18 Pro' \
  -derivedDataPath /tmp/rushhour-build build
python3 tools/convert_native_assets.py --check
```

Use a simulator installed on your Mac if that named device is unavailable. No Xcode test target exists yet; the current evidence is compile, asset integrity and manual simulator behavior, not a claim of campaign unit tests.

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
