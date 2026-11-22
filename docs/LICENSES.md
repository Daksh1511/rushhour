# RushHour third party licenses

This register distinguishes inspected source material from resources actually included in the app. Updated November 18, 2026. The native preview bundles selected Kenney derivatives and uses Apple system APIs. No third-party runtime software packages are installed.

| Resource | Version from supplied license | License stated in supplied file | Preserved notice | State |
| --- | --- | --- | --- | --- |
| Kenney Food Kit | 2.0 | CC0 1.0 | [Original](licenses/kenney-food-kit.txt) | Inspected, candidate assets only |
| Kenney Furniture Kit | 2.0 | CC0 1.0 | [Original](licenses/kenney-furniture-kit.txt) | Four source models used as USDZ derivatives |
| Kenney Mini Characters | 2.0 | CC0 1.0 | [Original](licenses/kenney-mini-characters.txt) | Worker and palette used; idle/walk/sit derivatives |

The supplied notices state that commercial use is allowed and attribution is optional. Preserve those notices and include “Kenney” in the app's Credits as a project courtesy. This statement reports the supplied files; it is not a license grant for unrelated content. Original bytes and source hashes are recorded in `docs/reference/sources.json`.

Discovery sources: [Food Kit](https://kenney.nl/assets/food-kit), [Furniture Kit](https://kenney.nl/assets/furniture-kit), [Mini Characters](https://kenney.nl/assets/mini-characters), [CC0 text](https://creativecommons.org/publicdomain/zero/1.0/). The downloaded files are the evidence for the inspected versions; a live page may later carry a different pack version.

## Software and other media

`assets/manifests/dependencies.json` records the Apple frameworks, system typography, four SF Symbols and authoring tools used in T01. The former Expo package list is retained as superseded and not installed. Before installing or copying a library/component, record its exact version or revision, purpose, upstream license location, license text/notice, modifications and date checked. No Reusables code has been copied; its original proposal was superseded by native SwiftUI.

Do not claim a planned library has been audited, or infer that its documentation license is its code license. Audit transitive notices from the locked install before distribution. Sound, music, generated backdrops and new animation edits each need their own records when added.

## Project and reference material

The owner's Word documents are private project references, not third-party runtime assets. Their hashes and extracted interface provenance are recorded. Original project code has no public open-source license selected. CC0 asset notices do not change ownership or licensing of the app code.

## Native preview resources

Selected GLB sources and the external `colormap.png` are copied unchanged under `assets/native-source`. Seven converted USDZ packages are bundled under `ios/RushHour/Models`; [the native manifest](../assets/manifests/native-assets.json) records their source/output hashes, palette dependency, selected clip, tool version and compliance result. No food props, sound, custom font, generated image or new keyframe animation are bundled yet. Floor, walls, board, path movement and UI shapes are original project code in RestaurantScene/RestaurantPreview.

The installed Xcode license is preserved byte-for-byte as [Apple Xcode and SDK agreement](licenses/apple-xcode-sdk.rtf), license ID EA2002 (GM); its hash is in the dependency register. System symbols `fork.knife`, `sparkle`, `pause.fill` and `play.fill` are requested through SwiftUI inside the iOS UI, not exported as artwork or used as an app icon/logo. System fonts are accessed through native font APIs. These are Apple system resources, not CC0 assets. [Apple's published agreement](https://www.apple.com/legal/sla/docs/xcode.pdf) is the upstream reference; the local copy identifies the installed toolchain's notice.

Blender was installed during investigation but was not used to generate these files. It is not shipped and is not required to open or build this project.
