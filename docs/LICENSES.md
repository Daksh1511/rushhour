# RushHour third party licenses

This register distinguishes inspected source material from resources actually included in the app. Updated November 28, 2026. The app bundles selected Kenney derivatives, uses Apple system APIs, and resolves the Supabase Swift SDK and dependencies for account sign-in.

| Resource | Version from supplied license | License stated in supplied file | Preserved notice | State |
| --- | --- | --- | --- | --- |
| Kenney Food Kit | 2.0 | CC0 1.0 | [Original](licenses/kenney-food-kit.txt) | Six source models and their palette used as USDZ derivatives |
| Kenney Furniture Kit | 2.0 | CC0 1.0 | [Original](licenses/kenney-furniture-kit.txt) | Four source models used as USDZ derivatives |
| Kenney Mini Characters | 2.0 | CC0 1.0 | [Original](licenses/kenney-mini-characters.txt) | Three restaurant cast models and palette used; nine idle/walk/sit derivatives; construction worker retired |

The supplied notices state that commercial use is allowed and attribution is optional. Preserve those notices and include “Kenney” in the app's Credits as a project courtesy. This statement reports the supplied files; it is not a license grant for unrelated content. Original bytes and source hashes are recorded in `docs/reference/sources.json`.

Discovery sources: [Food Kit](https://kenney.nl/assets/food-kit), [Furniture Kit](https://kenney.nl/assets/furniture-kit), [Mini Characters](https://kenney.nl/assets/mini-characters), [CC0 text](https://creativecommons.org/publicdomain/zero/1.0/). The downloaded files are the evidence for the inspected versions; a live page may later carry a different pack version.

## Software and other media

`assets/manifests/dependencies.json` records the Apple frameworks, system typography, system symbols, test tooling and authoring tools used by the current native preview. The former Expo package list is retained as superseded and not installed. Before installing or copying a library/component, record its exact version or revision, purpose, upstream license location, license text/notice, modifications and date checked. No Reusables code has been copied; its original proposal was superseded by native SwiftUI.

Do not claim a planned library has been audited, or infer that its documentation license is its code license. Audit transitive notices from the locked install before distribution. Sound, music, generated backdrops and new animation edits each need their own records when added.

## Project and reference material

The owner's Word documents are private project references, not third-party runtime assets. Their hashes and extracted interface provenance are recorded. Original project code has no public open-source license selected. CC0 asset notices do not change ownership or licensing of the app code.

## Native preview resources

Selected GLB sources and the external `colormap.png` are copied unchanged under `assets/native-source`. Nineteen converted USDZ packages are bundled under `ios/RushHour/Models`; [the native manifest](../assets/manifests/native-assets.json) records their source/output hashes, palette dependency, selected clip, tool version and compliance result. Six Food Kit props are now bundled. No sound, custom font binary, generated image or new keyframe animation is bundled. Checker tiles, floor/walls, door/window, awning, menu board, mats, path movement, UI shapes and letter-R treatment are original project code. Their sources and hashes are recorded separately from the unchanged Kenney derivatives.

The installed Xcode license is preserved byte-for-byte as [Apple Xcode and SDK agreement](licenses/apple-xcode-sdk.rtf), license ID EA2002 (GM); its hash is in the dependency register. Current explicit system symbols are `sparkle`, `pause.fill`, `circle.fill`, `clock.arrow.circlepath` (History) and `gearshape` (Settings), requested through SwiftUI inside the iOS UI. T01’s `fork.knife` and `play.fill` were removed in T02; prior use remains in Git history. No system symbol is exported as artwork or used as an app icon/logo. The brand is a typographic letter R. XCTest is used only in the test runner, not the app. System fonts are accessed through native font APIs. These are Apple system resources, not CC0 assets. [Apple's published agreement](https://www.apple.com/legal/sla/docs/xcode.pdf) is the upstream reference; the local copy identifies the installed toolchain's notice.

T03 adds original SwiftUI screen/card/selection-marker code, recorded with source hashes in the asset register. Settings contains credits for all three Kenney packs now bundled. T03 added no imported media; T04 adds only the registered Kenney source models, palettes and clip selections. No third-party runtime package was added.

Blender was installed during investigation but was not used to generate these files. It is not shipped and is not required to open or build this project.

## Demo recording

The silent [demo video](DEMO_VIDEO.md) and its poster are original recordings of this project at the source commit listed in `artifacts/demo/metadata.json`. They contain the registered Kenney CC0 assets, original UI/story, and Apple system typography/controls. Underlying notices above continue to apply; the composite video is not designated CC0. The closing card uses original text and Apple system font APIs. No music, voice, stock media, custom fonts or new character clips were added. AVFoundation/AppKit/Core Animation are authoring tools only and are not new app dependencies.

T08 reuses all 19 registered USDZ files unchanged. Seat-aware routes, timing, dish visibility, a small root-tilt reaction, speaker framing and typed-text presentation are original project code registered with source hashes. No new character clip, texture, model, sound, symbol, font or third-party dependency was imported. Simulator evidence screenshots contain those same registered resources.

T09 adds original save/recovery/history UI and Foundation file operations. UIKit’s background-task API is used only to give an in-flight local save time to finish. These are already registered Apple SDK APIs; no third-party package, model, clip, font, symbol or audio resource was added. T09 screenshots contain the same registered project/Kenney/system resources.

T10 adds original scene-error layout and test code plus a simulator screenshot. The screenshot includes previously registered Kenney CC0 art and Apple system resources; original notices remain intact. No new model, animation, font, sound or third-party library was added.

The November 28 T10 simulator evidence screenshot is an original app capture containing previously registered Kenney CC0 assets and Apple system resources; the composite is not designated CC0. No new app asset or runtime dependency was added.

November 28 large-iPhone simulator screenshots are original app captures with previously registered Kenney CC0 assets and Apple system resources; composites are not designated CC0. No new art, animation, font, sound or app library was added.

## Account SDK and dependency notices

Supabase Swift 2.55.6 (MIT) and the pinned SwiftPM dependencies are recorded with revision, license and exact preserved source notices in `assets/manifests/dependencies.json` and `docs/licenses/auth/`. `ios/RushHour/ThirdPartyNotices.txt` combines those notices and is accessible in Settings. Apple AuthenticationServices provides the Apple-branded system button; it is covered by the existing Apple SDK agreement. Simulator screenshots use the previously registered Kenney CC0 art and Apple resources. No new model, animation, sound or font was added.

The T11 [first-playable demo](DEMO_VIDEO.md) and its four screenshots are original simulator captures of the current app. They include the same Kenney CC0 models, original UI/story, and Apple system controls; underlying notices remain in this document and the app. The composite is not designated CC0. No new third-party media was added. Provenance and SHA-256 hashes are in `artifacts/demo/t11/metadata.json` and the asset register.


## Teammate-supplied game engine

The private repository includes the owner-supplied `vendor/rushhour-engine-v1.zip` and a generated JavaScript bundle. No explicit license was found in the supplied package. Its use here is based on the owner’s integration request; do not represent it as open source or redistribute it publicly without confirming rights with its author. See `vendor/README.md` for hashes and build provenance.


## RushHour app icon

`ios/RushHour/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png` is a restaurant illustration generated for this project with the image-generation tool on November 29, 2026 and resized to the iOS icon dimensions. It is a new project image; it does not incorporate the Kenney model files. The project has not selected a public license for its original materials.


The owner-supplied teammate engine 1.0.1 is retained in `vendor/rushhour-engine-v1.0.1.zip`; no explicit license was found in the supplied package. Confirm rights before public redistribution. The prior 1.0.0 bundle is also retained as a compatibility-test fixture.

The owner-supplied teammate engine 1.0.2 is retained in `vendor/rushhour-engine-v1.0.2.zip`; no explicit license was found in the supplied package. Confirm rights with its author before public redistribution.

The owner-supplied 1.0.3 engine archive is retained in `vendor/rushhour-engine-v1.0.3.zip`; no explicit license was found. Confirm rights with its author before public redistribution.
