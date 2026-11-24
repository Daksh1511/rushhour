# RushHour current status

Updated November 24, 2026, America/Chicago.

## Current milestone

T04 replaces the construction-worker preview with Sam and two customer variants, adds six food/serving props, and keeps the four existing furniture models. Nineteen registered USDZ files are bundled. Three old worker packages are retired; source art, license notices and prior output history remain preserved. See [asset selection](ASSET_SELECTION.md) and [test evidence](evidence/T04/validation.json).

T03 navigation remains available: welcome → scenario → forecast → planning → service → decision → review → results, with History/Settings. This is still one sample October walkthrough with no calculated season results or local saves. The typed presentation provider is not the complete engine interface.

Open `ios/RushHour.xcodeproj`, choose RushHour and an iPhone simulator, then Run. No initialization, packages or conversion step. Debug Settings → Open design preview exposes cast/clip checks. iOS 18 minimum; Xcode 27.2 / iOS 27.2 simulator tested. Physical-device performance is still pending.

## Next task

T05: implement the deterministic scripted adapter behind the presentation boundary, preserving the frozen contract. T06/T07 connect complete October–January content/screens; T08 supplies final service choreography; T09 adds local saves. Do not treat decorative motion or prototype UI selections as financial calculations.

## Working decisions

- SwiftUI/RealityKit, one restaurant/staffing scenario, portrait/light appearance, warm cream/red, fixed camera.
- Guest play; no voice, account/cloud services or runtime package dependencies.
- Active task branch: `feature/T04-restaurant-assets`; private remote `Daksh1511/rushhour`. Verify publication using Git.
- Daily 9 PM America/Chicago checkpoint remains a safeguard for completed changes, with no automatic main merge.
