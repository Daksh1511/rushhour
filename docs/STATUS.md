# RushHour current status

Updated November 26, 2026, America/Chicago.

## Current milestone

T09 adds versioned local saves, automatic screen resume, pending plan/reply restoration, saved movement preferences and completed-season history. January completion archives the run before starting another; identical replays retain separate history entries with the same authored results. See [local saves](LOCAL_SAVES.md) and [validation](evidence/T09/validation.json).

A serialized writer uses verified temporary-file replacement and a previous-good backup. Invalid/future files are protected; explicit backup recovery preserves the original. Storage failures block further changes until Retry or explicit unsaved play. No deletion UI, account, cloud save or external package was added.

The full October–January campaign, T08 service choreography and Sam dialogue remain intact. Saves preserve logical screens/selections, while decorative animation/text reveal restart. All 19 Kenney USDZ files, scripted engine and frozen contract are unchanged.

Persistence checks pass 346 assertions, including real process interruption at three writer boundaries. Model/engine regression and six small-iPhone plus three large-iPhone UI cases pass. Physical-device storage/performance, power-loss behavior, minimum-OS and complete VoiceOver checks remain open.

Open `ios/RushHour.xcodeproj`, choose RushHour and an iPhone simulator, then Run. No initialization or packages. The [74-second demo](DEMO_VIDEO.md) remains the earlier T07 recording, before choreography and saving.

## Next task

T10: first-frame 3D loading polish, full accessibility audit and sustained device/performance checks. Verify the saved/recovered flows under physical-device storage pressure when a phone is available. T11 first-playable delivery follows those gates; no release is tagged yet.

## Working decisions

- Native SwiftUI/RealityKit, portrait iPhone, one restaurant/staffing scenario, cream/red palette.
- Guest play; local saves; no voice, account/cloud service or production simulation.
- Active branch: `feature/T09-local-saves`; private remote `Daksh1511/rushhour`.
- Daily checkpoint remains a safeguard; no automatic main merge.
