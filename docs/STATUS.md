# RushHour current status

Updated November 23, 2026, America/Chicago.

## Current milestone

T03 adds the native app shell: welcome → scenario → forecast → planning → service → decision → review → results, plus History and Settings. Native Back preserves the current preview selection; starting another preview clears it. History is honestly empty because previews are not saved. Settings controls decorative movement for the current launch and includes asset credits.

`CampaignDataSource` and `AppServices` provide a typed presentation-data boundary with one factory. The sample provider has no financial calculation, production engine, complete October–January campaign or persistence. See [navigation guide](NAVIGATION.md) and [test evidence](evidence/T03/validation.json). The TypeScript reference is unchanged.

Open `ios/RushHour.xcodeproj`, choose RushHour and an iPhone simulator, and Run. No initialization or package install is needed. Command-U runs UI checks. Xcode 27.2 / iOS 27.2 simulators are tested; iOS 18 is the minimum target. Physical-device performance remains unverified.

## Next task

T04: curate final staff/customer art and food props, preserving conversion and license records. T05 then supplies the deterministic scripted adapter; T06/T07 connect the four-month content/screens, and T09 adds local saves. Do not mark the app shell as a complete playable season.

## Working decisions

- SwiftUI/RealityKit; one restaurant, one staffing scenario, portrait/light appearance, warm cream/red and fixed camera.
- Guest play; no voice, accounts, cloud service or runtime package dependencies.
- Active task branch: `feature/T03-app-navigation`; private remote `Daksh1511/rushhour`. Verify commit/push state from Git.
- Daily checkpoint at 9 PM America/Chicago remains a safeguard for completed changes; no automatic feature work or main merge.
