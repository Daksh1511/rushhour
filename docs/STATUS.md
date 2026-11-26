# RushHour current status

Updated November 26, 2026, America/Chicago.

## Current milestone

T08 adds a first restaurant service loop: two guests arrive, wait, walk to their own seats, receive food, react, dine and leave. Sam stays at pickup and appears in a closer view for decisions and replies. Dialogue can reveal gradually or display immediately; full text remains accessible. Motion off shows a static seated scene with the same choices and results. See [choreography](CHOREOGRAPHY.md) and [validation](evidence/T08/validation.json).

The full October–January campaign remains repeatable and labelled with authored prototype values. Only accepted engine commands change outcomes; the decorative clock pauses offscreen, in decisions and in the background. All 19 Kenney USDZ files and the frozen contract are unchanged. No new dependency, sound or clip import.

Route/clock, model/engine, asset integrity and simulator checks pass, with recorded failed attempts and corrections. A simulator can report model readiness before its first visible 3D frame; loading presentation still needs polish. Physical-device performance/foot contact and the final accessibility audit remain open.

Open `ios/RushHour.xcodeproj`, choose RushHour and an iPhone simulator, then Run. No initialization or packages. Progress remains in memory only. The [74-second demo](DEMO_VIDEO.md) is the earlier T07 version, before choreography.

## Next task

T09: versioned local saves, safe resume and completed-season history. T10 covers first-frame loading polish, physical-device performance and final accessibility verification.

## Working decisions

- Native SwiftUI/RealityKit, portrait iPhone, one restaurant/staffing scenario, cream/red palette, fixed cameras.
- Guest play; no voice, account/cloud service or production simulation.
- Active branch: `feature/T08-choreography`; private remote `Daksh1511/rushhour`.
- Daily checkpoint remains a safeguard; no automatic main merge.
