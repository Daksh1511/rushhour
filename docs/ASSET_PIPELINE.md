# RushHour assets and animation pipeline

The supplied Kenney packs provide the initial art family. Inventory source models before importing anything. A source asset being available does not mean it is used by the app.

## Inspected inventory

| Pack | GLB models | Animated models | Initial purpose |
| --- | --- | --- | --- |
| Food Kit 2.0 | 200 | 0 | Plates, food, bags and kitchen props |
| Furniture Kit 2.0 | 140 | 0 | Tables, chairs, counters and kitchen equipment |
| Mini Characters 2.0 | 43 | 20 | Staff/customers; remaining files are accessories/props |

Each of the 20 animated character GLBs contains 32 named clips, including `idle`, `walk`, `sit`, `emote-yes`, `emote-no`, holding/interacting and wheelchair motion. These counts were inspected from GLB JSON chunks, not inferred from thumbnails. T01 imports worker idle/walk/sit into RealityKit; all other models and clips remain candidates. Physical-device compatibility is still pending.

`assets/manifests/source-models.json` contains a path, size, SHA-256, rig flag and clip names for every supplied GLB. `source-files.csv` records every source-pack file, including alternative formats and previews. The pack/license and reference-document checksums are in `docs/reference/sources.json`. Full source packs remain in the parent folder; do not commit every redundant format into the app.

## Selected candidates

`assets/manifests/asset-register.json` starts with a small candidate list. T01 marks the worker, tableRound, chair, kitchenBar and pottedPlant as runtime-used in the preview; the remaining entries are candidates. `native-assets.json` tracks seven USDZ derivatives and their exact source copies. Every runtime dependency must travel with the repository/build; do not leave an app referencing `../kenney_*` on the owner's machine.

The first scene needs a worker, two customers, a table, chairs, kitchen counter, stove, fridge, plant and a few dishes. Use a floor/wall built from simple geometry or a project-created backdrop. Do not assume a food truck, apron, menu board, talking animation or finished restaurant background is present.

## Record every transformation

For an imported/derived asset store: stable ID, pack and original relative path, original SHA-256, source URL, license ID and original notice, repository output path and SHA-256, purpose/screen, scale/units/pivot, material/texture dependencies, modifications, tool/version/settings, date, task/change ID and verification result. Generated backgrounds require the prompt/tool/date/reference provenance and applicable usage terms; do not assign Kenney's CC0 license to generated artwork.

Keep originals immutable outside the app. A conversion or animation edit produces a new derivative path and record. Retired assets stay traceable in history. Export presets and repeatable conversion scripts belong in `tools/` when introduced.

## Animation mapping

| Behavior | Source clip | Additional presentation work |
| --- | --- | --- |
| Waiting or listening | `idle` | Stable standing position |
| Entering, moving, leaving | `walk` | Root path movement and speed alignment |
| Seated customer | `sit` | Chair anchor and orientation |
| Carrying order | `holding-both` or `holding-right` | Attach/align a bag or prop after inspecting bones |
| Positive reaction | `emote-yes` | Text/icon consequence |
| Negative reaction | `emote-no` | Text/icon consequence |
| Staff dialogue | `idle` plus a suitable `interact-*` gesture | Authored text card; no claimed talking/lip-sync clip |

The first three worker mappings are runtime-used and simulator-checked in `animation-register.json`; other mappings remain planned. Update loop/one-shot behavior, clip ranges, fades, playback speed and lifecycle checks when implemented. No animation callback may calculate rewards or choose an event.

## License workflow

Preserve each downloaded license byte-for-byte. Record exact package/version and notice for libraries when installed. Credits should list the actual used resources, not every candidate found online. No additional third-party art, sounds, fonts or animation files are currently approved as used. T01 uses system typography, native shapes and four SF Symbols registered in `dependencies.json`.

## Native conversion and scene settings (T01)

Run `tools/convert_native_assets.py` only when authoring assets. It preserves curated source GLBs and external palette textures in `assets/native-source`, selects a single named clip into a temporary GLB, converts GLB → USDA → USDC → USDZ, repairs external texture references before packaging, and checks each output with `usdchecker`. Generated USDZ files are committed and copied by Xcode as a Models folder. No Blender or conversion tool runs during Build. Apple USD Tools version, source/texture/output hashes and clip durations are in `native-assets.json`.

No keyframe editing was performed. Loop all animation resources at normal speed with a 0.15-second transition; path movement is renderer-authored and separate from skeleton motion. Native scale/pivot, camera and lighting defaults are in [architecture](ARCHITECTURE.md). Screenshot/recording and known chair/path limitations are in [native build evidence](NATIVE_BUILD.md). Runtime clones share source art but own their animation playback. System Reduce Motion and inactive scene phase pause decorative motion; accessibility and sustained-device tests remain pending.
