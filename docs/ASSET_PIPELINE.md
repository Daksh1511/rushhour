# RushHour assets and animation pipeline

The supplied Kenney packs provide the initial art family. Inventory source models before importing anything. A source asset being available does not mean it is used by the app.

## Inspected inventory

| Pack | GLB models | Animated models | Initial purpose |
| --- | --- | --- | --- |
| Food Kit 2.0 | 200 | 0 | Plates, food, bags and kitchen props |
| Furniture Kit 2.0 | 140 | 0 | Tables, chairs, counters and kitchen equipment |
| Mini Characters 2.0 | 43 | 20 | Staff/customers; remaining files are accessories/props |

Each of the 20 animated character GLBs contains 32 named clips, including `idle`, `walk`, `sit`, `emote-yes`, `emote-no`, holding/interacting and wheelchair motion. These counts were inspected from GLB JSON chunks, not inferred from thumbnails. Clips are present; their appearance and compatibility in the app still require T01.

`assets/manifests/source-models.json` contains a path, size, SHA-256, rig flag and clip names for every supplied GLB. `source-files.csv` records every source-pack file, including alternative formats and previews. The pack/license and reference-document checksums are in `docs/reference/sources.json`. Full source packs remain in the parent folder; do not commit every redundant format into the app.

## Selected candidates

`assets/manifests/asset-register.json` starts with a small candidate list. None is marked as shipped. During T04 copy selected files to repo-local asset paths and update their status and hashes. Every runtime dependency must travel with the repository/build; do not leave an app referencing `../kenney_*` on the owner's machine.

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

The initial mapping is recorded in `animation-register.json` as planned, not tested. Update loop/one-shot behavior, clip ranges, fades, playback speed and lifecycle checks when implemented. No animation callback may calculate rewards or choose an event.

## License workflow

Preserve each downloaded license byte-for-byte. Record exact package/version and notice for libraries when installed. Credits should list the actual used resources, not every candidate found online. No additional third-party art, sounds, fonts or animation files are currently approved as used. The initial UI can use system fonts and native shapes until icons are selected and registered.
