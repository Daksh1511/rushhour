# RushHour demo video

[Watch the portrait demo](../artifacts/demo/RushHour-demo.mp4).

Recorded from the real native app at commit `c1f7dc84340ccda323108bdbc2d78015e838c338`, using an iPhone 17e simulator on iOS 27.2. The video shows welcome, planning, 3D service, a decision, Sam’s response, monthly reviews and the January ending. October is shown in detail; later months are shortened into a montage. All four months were actually played through the UI, choosing pickup support and helping Sam each time. The resulting final cash is $5,480 and authored season profit is $480.

This is a silent screen recording, not a mockup or a recording of a physical iPhone. The final four-second card identifies it as a prototype, notes authored outcomes and explains that progress is not saved after closing. No music, narration, stock media or generated artwork was added. The app uses diagnostic walking loops; final choreography is still planned. This recording is not evidence of physical-device animation performance.

## Sources and rights

The recording contains the project’s original interface/story, rendered Kenney Food Kit, Furniture Kit and Mini Characters art, and Apple system typography/controls. Existing notices remain in [licenses](LICENSES.md). The final text card uses system typography and original project text. The video is a project demo artifact, not an app-bundled resource; it does not change the underlying resource licenses. Its provenance, output hash, dimensions and recording/editing details are in `artifacts/demo/metadata.json` and the asset register.

## Reproduce on a Mac with Xcode

Use a booted portrait iPhone simulator and a fresh temporary work directory. `tools/demo/record_demo.py` copies the iOS project there, appends `DemoWalkthrough.swift` only to that temporary test target, records the simulator, plays one complete four-month path through UI controls and logs real-time segment markers. It never edits app source or injects engine state. The temporary 9:41 status-bar override is cleared when recording ends. The raw recording/test build stay in the work directory.

```sh
python3 tools/demo/record_demo.py --repo "$PWD" --work /tmp/rushhour-demo-new --device YOUR_SIMULATOR_ID
xcrun swiftc -parse-as-library -module-cache-path /tmp/rushhour-demo-new/compiler-cache tools/demo/ExportDemo.swift -o /tmp/rushhour-demo-new/export-demo
/tmp/rushhour-demo-new/export-demo /tmp/rushhour-demo-new/raw.mov /tmp/rushhour-demo-new/segments.json /tmp/rushhour-demo-new/RushHour-demo.mp4 /tmp/rushhour-demo-new/export-metadata.json
```

The accepted export is 74 seconds, portrait 720 × 1558, 30 fps, with no audio. See the metadata for its exact size and SHA-256.

The exporter keeps only the marked intervals, scales to 720 pixels wide at 30 fps, and places the prototype card over the final four seconds. It adds no audio. It also exports sampled frames for visual review. Timing is measured from the simulator recorder’s first-frame notification to the UI harness’s clock markers, so review the actual output after every capture. Apple’s SDK emits deprecation warnings for the older mutable video-composition authoring APIs; they compile and export successfully with the current toolchain. This tooling is not shipped inside the iOS app.

Since T09, the recording harness launches with `--memory-only` so recording a new walkthrough cannot resume or alter player saves. The existing video and its creation hashes remain historical T07 evidence; use its recorded source revision for that exact UI. Running the workflow on the current branch captures the current app.
