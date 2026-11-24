# T04 restaurant cast and props

The native preview now uses a restaurant cast instead of the construction-worker test model. All source art remains Kenney CC0 1.0. No new external library, generated image, sound, custom font or authored keyframe animation was introduced.

## Selected art

| Runtime ID | Source | Role / transform |
| --- | --- | --- |
| `sam-{idle,walk,sit}` | Mini Characters `character-male-d.glb` | Sam, vest-and-shirt staff character; height 0.95 |
| `customer-a-{idle,walk,sit}` | Mini Characters `character-female-a.glb` | Customer A; height 0.95 |
| `customer-b-{idle,walk,sit}` | Mini Characters `character-male-b.glb` | Customer B; height 0.95 |
| `table`, `chair`, `counter`, `plant` | Existing Furniture Kit selection | Existing four derivatives retained byte-for-byte |
| `burger`, `fries`, `pizza`, `plate`, `bag`, `frappe` | Food Kit GLBs of the same names | Six unique food/serving props; plate instantiated twice |

The renderer loads 19 registered USDZ files: nine character/clip combinations, four furniture models and six food props. Default scenes contain Sam and two customers. Debug controls can show six independent actor clones. `RestaurantAssets.swift` declares stable runtime IDs; `native-assets.json` records their source/output/palette hashes, source URLs, original notices, clip durations, conversion tool and validation. `asset-register.json` records used/candidate/retired states and `animation-register.json` maps each actual clip across the three cast variants.

The former `worker-idle`, `worker-walk` and `worker-sit` runtime files are removed from the bundle. Their original GLB/palette remain preserved, and their last active output hashes/paths are in `native-assets.json`'s `retired_assets`. Git commit `d411d851c1cd869cd0c966d36bd8d2f6d2b09bf2` retains the previous packages. They are retired, not reclassified as new restaurant art.

## Conversion details

Original GLB files and palettes are copied byte-for-byte under `assets/native-source`. The optional converter selects a single named clip, resolves palette paths and packages USDZ through Apple USD Tools 0.25.2. The new food palette is preserved separately from the character palette. Converted packages are committed; Xcode never runs conversion.

The fries GLB contains two nodes and two meshes with duplicate `fries` display names. The initial Apple import produced conflicting USD prim names. Conversion now gives duplicates deterministic unique display names only in a temporary derivative. Exact renames are in its native manifest row. Geometry buffer bytes, node/mesh indices, source files and keyframes are unchanged. A regression test verifies preserved binary data and references.

Conversion reuses a registered output only when source, all recorded textures, tool version and output hash still match. Use `--force` after an intentional conversion-algorithm change. `--check` verifies the entire active selection, every bundled USDZ, source/palette/output hashes and notice presence; an unregistered or retired file left in Models fails the check. It also checks archive integrity. Fifteen new packages pass `usdchecker`; the four unchanged furniture outputs retain their prior compliance evidence.

## Placement and motion

Characters use visual-bound height normalization (0.95), X/Z centering and Y grounding. Foods use max(X,Z) footprint width instead of height, so a thin plate does not become oversized. Exact widths are in `docs/design/tokens.json`. Burger and pizza sit above computed plate bounds; fries/drink sit at table level, and the takeaway bag sits on the counter.

Idle/Walk/Sit are the existing Kenney clip names, looped at normal speed with a 0.15-second transition. Short separate inspection lanes keep the preview cast spread out. These are not complete arrival/queue/seat/service routes; T08 owns locomotion synchronization and seat-aware choreography. In Sit diagnostics each actor receives a chair; final seated contact still needs T08 polish. No eating, talking or lip-sync clip is claimed.

Inactive scenes, decision screens, user pause, the temporary movement preference and Reduce Motion retain the existing pause rules. Animation remains decorative and cannot change sample choices or future game outcomes.

## Validation

`AssetTests` waits for all models, checks the runtime audit, selects all three clip modes, toggles three/six actors, pauses/resumes and reloads. Screenshots show the actual models and palette textures, not a mockup. Navigation and scene-recovery regression checks keep the T03 app flow covered. [Final evidence](evidence/T04/validation.json) records actual devices, commands, screenshots, corrected failures and remaining limits.

Physical-iPhone performance, sustained memory behavior, full accessibility and finished restaurant choreography remain unverified. Build/run still requires only Xcode and an installed iPhone simulator.
