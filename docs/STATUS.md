# RushHour current status

Updated November 25, 2026, America/Chicago.

## Current milestone

T05 implements a native deterministic scripted adapter: four-month lifecycle, two plan presets, stable team decisions, authored results, restart, representative snapshots, and JSON save/restore with reachability validation. One factory selects the engine. See [adapter guide](SCRIPTED_ENGINE.md) and [test evidence](evidence/T05/validation.json).

The visible app still uses the T03 sample October walkthrough and T04 restaurant cast/food. The adapter is compiled into Xcode but is not yet wired to the campaign screens. No disk saves or production simulation. The frozen TypeScript reference is unchanged; native bridge differences are documented.

Open `ios/RushHour.xcodeproj`, select RushHour and an iPhone simulator, and Run. No initialization, package install or asset conversion. `sh tools/check_engine.sh` runs engine acceptance checks separately from Command-U UI tests. Physical-iPhone performance remains pending.

## Next task

T06: author the four-month scenario using the adapter fixtures as a lifecycle scaffold, versioning content changes. T07 then connects the complete campaign screens; T08 handles final service choreography; T09 adds local saves. Do not mistake fixture coverage for a finished game.

## Working decisions

- SwiftUI/RealityKit, portrait iPhone, one restaurant/staffing scenario, warm cream/red, fixed camera.
- Guest play; no voice, accounts/cloud service or runtime package dependencies.
- Active branch: `feature/T05-scripted-adapter`; private remote `Daksh1511/rushhour`. Verify publication with Git.
- Daily checkpoint remains a safeguard for completed changes, with no automatic main merge.
