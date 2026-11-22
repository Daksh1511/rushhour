# RushHour current status

Updated November 18, 2026, America/Chicago. Simulator work and evidence were recorded November 17.

## Current milestone

T00 foundation is published. T01 now supplies a native SwiftUI + RealityKit Xcode project on `experiment/T01-native-3d`, following the owner's explicit native Swift choice. Open `ios/RushHour.xcodeproj`, choose RushHour and an iPhone simulator, then Run. No initialization or package install is needed.

The simulator build and real USDZ rendering work. Idle/Walk/Sit controls, one/six characters, pause/resume, reload and a Home-screen return were observed. Seven converted assets passed USD compliance and hash checks. See [native build evidence](NATIVE_BUILD.md). This is a 3D scene preview, not the four-month playable game. No game engine or local save is implemented.

## Next task

T02: refine portrait restaurant composition, proportions, lighting and design tokens for welcome, service and dialogue. Use the economical options in the task matrix and only the current context. Physical-device performance remains an open T01 gate; do not claim simulator FPS proves a phone target. T03 native screen navigation follows T02.

## Working decisions

- Native SwiftUI/RealityKit supersedes Expo. Preserve the TypeScript contract; teammate integration needs a Swift package or explicit JavaScript/JSON adapter later.
- One `sta_weekend` scenario, October–January, deterministic authored outcomes, guest/local save, warm cream/red and fixed elevated camera.
- iPhone portrait, deployment target iOS 18. Tested Xcode 27.2 / iOS 27.2 simulator only. No personal signing team in Git.
- Private remote: `Daksh1511/rushhour`. Verify actual commit/push status from Git; this note is not proof of a push.
- Daily checkpoint remains active at 9 PM America/Chicago (`rushhour-daily-git-checkpoint`). It does not start features or merge to main. Scheduling does not guarantee a cheaper model.
