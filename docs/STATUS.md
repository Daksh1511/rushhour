# RushHour current status

Updated November 23, 2026, America/Chicago (session date). Test artifacts retain their actual UTC timestamps.

## Current milestone

T00 foundation and T01 native preview are committed and published. T02 adds a portrait design system, a more detailed 3D restaurant, and welcome → service → dialogue preview states. Open `ios/RushHour.xcodeproj`, select RushHour and an iPhone simulator, then Run. No initialization or package install is needed.

The T02 UI checks cover both sample replies and the largest Dynamic Type category on small and large portrait simulators. See [composition](design/PORTRAIT_COMPOSITION.md) and [test evidence](evidence/T02/validation.json) for actual outcomes. The conversation is sample presentation only: no engine, four-month campaign or local save is implemented. Physical-iPhone performance is still unverified.

## Next task

T03: build the native screen/navigation shell using the T02 theme, with a typed engine boundary and loading/empty/error states. Keep game rules in T05 and persistence in T09. Use the economical options in the task matrix. Physical-device measurement remains an open T01 gate; simulator checks do not close it.

## Working decisions

- Native SwiftUI/RealityKit supersedes Expo. Preserve the TypeScript contract; teammate integration needs a Swift package or explicit JavaScript/JSON adapter later.
- One `sta_weekend` scenario, October–January, deterministic authored outcomes, guest/local save, warm cream/red and fixed elevated camera.
- iPhone portrait, iOS 18 minimum. Tested Xcode 27.2 / iOS 27.2 simulator only. No personal signing team in Git.
- Active branch: `feature/T02-portrait-composition`. Private remote: `Daksh1511/rushhour`. Verify commit/push state from Git; this note is not proof of a push.
- Daily checkpoint remains active at 9 PM America/Chicago. It checkpoints existing changes and does not start features or merge to main.
