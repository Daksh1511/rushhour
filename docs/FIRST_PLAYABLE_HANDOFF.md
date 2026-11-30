# RushHour first-playable handoff

## Start the app

Open `ios/RushHour.xcodeproj` in Xcode, select the **RushHour** scheme and an installed portrait iPhone simulator, and press **Run**. No app initialization, asset conversion, npm or CocoaPods is required. On the first build Xcode must resolve the pinned Supabase Swift package and dependencies; that requires network access. A simulator build does not need an Apple Developer membership. For a physical phone, Xcode needs a suitable signing team and device setup; physical-device behavior is not verified.

Guest play works from a fresh clone without account configuration. This Mac has an ignored local Supabase configuration. A different checkout needs its own public project URL and publishable key to enable email-link sign-in; never place a secret/service-role key in the app or repository. See [account setup](ACCOUNT_SETUP.md). On the owner's simulator, email-link delivery, sign-in, reopening and sign-out with local progress retained were confirmed by the owner. Supabase's default sender is limited to project-team addresses; Apple and Google sign-in are disabled pending provider setup. Accounts do not sync game progress across devices.

## Play the prototype

Choose **Continue as guest**, select a situation on the home screen, and start the season. For each month: read the introduction and forecast, pick a plan, open service, resolve the decisions, then review the month. After January, view the result and start a new season or open History. Settings allows changing situations at any time; when a season is active, confirming starts a new one and replaces unfinished progress while completed History remains. Settings also allows restart from a previous completed month; choices from that month onward are replaced while earlier months are retained. Fifteen labels currently share one scripted story and outcomes; same ordered choices produce the same scripted result. There is one small restaurant and a fixed camera with animated 3D characters.

The teammate simulation opens by default, including once on existing installations. In Settings → Game engine, switch to the original scripted game or back to the simulation and confirm. Its seasons and History are separate from the original scripted game; switch back there to access the original progress. The simulation may present multiple decisions within a month. Monthly planning lets players adjust staffing, training, inventory, backup supply, pricing, promotion and cash reserve; the engine previews costs, demand, capacity and warnings without spending money. Decision screens show context; tap each option’s information button for its details, hints and a read-only immediate preview before confirmation, followed by an observed receipt. New engine 1.0.2 accepts 1.0.0 saves; already stored pending cards or reviews can retain older text. Earlier-month restarts use app-owned month-start checkpoints. The animated restaurant is a representative scene and does not yet display detailed simulated snapshots. The recorded demo shows the earlier scripted version.

Saves and history are local to the device; different people on the same device share that local progress. Voice input, cloud saves, tailored narrative for every situation and detailed simulation-driven animations are not implemented. The recorded walkthrough uses in-memory data and is not a save test.

## Test evidence and limitations

- T10 is complete under the owner's revised simulator-focused scope. The owner reported checking offline play, large text, contrast, touch targets and system Reduce Motion; the agent did not independently reproduce those specific checks. See [simulator QA](SIMULATOR_QA.md) for earlier automated checks and exact limits.
- An automated settled-screen touch-area, description and trait audit passed on one route; it does not establish every screen position, scenario or transition.
- The owner deferred the intermittent simulator blank first frame and transient History control, and removed manual VoiceOver testing. Do not describe those findings as fixed or VoiceOver as verified.
- The owner removed iOS 18 and physical-iPhone testing from T10. The target is iOS 18, but iOS 18, physical-device frame rate, memory, thermal and storage behavior are unverified. A simulator recording does not establish device performance.
- Google and Apple providers, account deletion and broader account behavior still need implementation or verification before a public account-based release. Account sign-in does not create cloud saves.
- The full test target includes lengthy and known-failing deferred rendering checks; choose focused tests from [native build notes](NATIVE_BUILD.md) rather than treating a partial result as a full suite pass.

## File map for a teammate

| Area | Start here |
| --- | --- |
| Navigation and screens | `ios/RushHour/AppShell.swift`, `ScreenComponents.swift`, `AppModel.swift` |
| Scripted engine and contracts | `ios/RushHour/EngineTypes.swift`, `ScriptedEngine.swift`, `CampaignData.swift`; frozen reference `src/contract/rushhour-contract.ts` |
| 3D scene and motion | `ios/RushHour/RestaurantScene.swift`, `RestaurantAssets.swift`, `ServiceChoreography.swift`, `Models/` |
| Saves and accounts | `ios/RushHour/LocalSaveStore.swift`, `LocalArchive.swift`, `AuthManager.swift`, `AuthScreen.swift` |
| Tests and records | `ios/RushHourUITests/`, `tools/tests/`, `docs/changes/`, `docs/evidence/` |
| Asset sources and licenses | `assets/native-source/`, `assets/manifests/`, `docs/LICENSES.md`, `docs/licenses/` |

Read [engine integration](INTEGRATION.md) before modifying either engine adapter. The teammate TypeScript package runs through a JavaScriptCore/JSON bridge. The two engines use separate save namespaces; app-owned checkpoints provide earlier-month restart for the teammate engine. Do not modify the frozen reference contract without coordination.

Kenney Food Kit, Furniture Kit and Mini Characters are used under their existing CC0 notices; the app also includes the Supabase Swift SDK and its dependencies with their bundled notices. See [licenses and attribution](LICENSES.md), [asset register](../assets/manifests/asset-register.json) and Settings → Open-source notices. Original RushHour project code has no selected public license.

## Remaining backlog

1. Complete Google and Apple provider setup, account deletion and account-specific release checks if accounts will be offered publicly.
2. Agree with the teammate on balancing, scenario content, source license and any future migration or engine updates.
3. Address deferred scene rendering and transition findings if the owner reopens them; verify real-device and minimum-iOS behavior before making device-performance or compatibility claims.
