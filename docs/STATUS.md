# RushHour current status

Updated November 25, 2026, America/Chicago.

## Current milestone

T07 connects the full October–January story to the native app: monthly introduction, forecast, plan, live restaurant, decision, immediate reply, review and final authored results. Views display adapter values and never calculate outcomes. Back restores uncommitted checkpoints; confirming a reply commits it and moves to feedback. Duplicate commands are guarded. See [navigation guide](NAVIGATION.md) and [evidence](evidence/T07/validation.json).

Progress and movement preferences last while the app stays open. Welcome resumes the current season; results can start a fresh one. No local disk saves, saved history, accounts or production simulation. All figures are labelled prototype values. Story version remains `little-table-season-1` and the frozen contract is unchanged.

Open `ios/RushHour.xcodeproj`, choose RushHour and an iPhone simulator, then Run. No initialization or packages. Command-U runs UI checks; `sh tools/check_campaign.sh` and `sh tools/check_engine.sh` run model/engine checks.

A [74-second portrait demo](DEMO_VIDEO.md) records the current campaign in the simulator, with October in detail and later months condensed. App source and milestone scope are unchanged.

## Next task

T08: replace diagnostic walking lanes with restaurant choreography and speaker presentation. T09 adds local saves/resume/history. Physical-iPhone performance and final accessibility audit remain pending.

## Working decisions

- Native SwiftUI/RealityKit, portrait iPhone, one restaurant/staffing scenario, cream/red palette, fixed camera.
- Guest play; no voice, account/cloud service or external runtime packages.
- Active branch: `feature/demo-video`; private remote `Daksh1511/rushhour`.
- Daily checkpoint remains a safeguard; no automatic main merge.
