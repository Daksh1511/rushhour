# RushHour current status

Updated November 25, 2026, America/Chicago.

## Current milestone

T06 supplies a coherent October–January story: opening, rainy lunches, winter market and a January routine. Plans and Sam’s decisions carry forward through callbacks, immediate replies, monthly reviews and three convergent endings. All 256 paths pass content and engine checks; three full transcripts were editorially reviewed. See [story and screen handoff](SEASON_STORY.md) and [evidence](evidence/T06/validation.json).

The adapter uses content version `little-table-season-1`; previous fixture saves fail explicitly as unsupported. Authored numeric outcomes are unchanged and labelled prototype values. No production simulation, new assets or contract edits.

The visible app still uses the original October preview and T04 cast/food. Story and engine compile into Xcode but are not yet connected to the campaign screens. No disk saves. Open `ios/RushHour.xcodeproj`, choose RushHour and an iPhone simulator, then Run. `sh tools/check_engine.sh` runs engine/content checks separately from Command-U UI tests.

## Next task

T07: connect introduction → forecast → plan → service → decision → feedback → review across all four months and show the ending. Use adapter data and the T06 handoff; preserve correct Back/disabled/double-tap behavior. T08 handles service choreography; T09 adds local saves. Physical-iPhone performance remains pending.

## Working decisions

- SwiftUI/RealityKit, portrait iPhone, one restaurant/staffing scenario, fixed camera, cream/red palette.
- Guest play; no voice, accounts/cloud service or external runtime packages.
- Active branch: `feature/T06-season-story`; private remote `Daksh1511/rushhour`.
- Daily checkpoint remains a safeguard for completed changes, with no automatic main merge.
