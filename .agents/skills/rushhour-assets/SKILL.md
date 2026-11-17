---
name: rushhour-assets
description: Inventory or register RushHour models, textures, animations and derivatives with provenance and license records. Use when art or animation inputs change, not for routine screen text edits.
---

Read `docs/ASSET_PIPELINE.md` and the specific entry in `assets/manifests/asset-register.json` or `animation-register.json`. Query large inventories with a script rather than loading them in full. `python3 tools/asset_inventory.py --check` verifies supplied source files when the source packs are available.

Preserve original files and license bytes. For each actual import or transformation record source/output paths and hashes, purpose, dependencies, modifications, tool/version/settings, rights and verification. Candidate assets are not runtime-used assets. Check rig and clip names from the GLB inventory; do not invent talking/eating animations. App-used files must be repository-local.

Animation is presentational and cannot determine game outcomes. Verify the affected asset in the real iOS rendering path and register any unavailable checks honestly. Update the per-file change record and relevant manifests, then use the project's normal checkpoint process.
