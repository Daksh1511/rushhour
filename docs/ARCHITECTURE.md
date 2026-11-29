# RushHour application architecture

Keep scripted game state, 3D presentation and native app controls separate so the teammate can replace game rules without rebuilding screens or animations.

## Selected native stack

The owner selected native Swift on November 17, 2026. The app is SwiftUI plus RealityKit, using a non-AR ARView with a fixed perspective camera. Open `ios/RushHour.xcodeproj`. The shared RushHour scheme builds without npm, CocoaPods, Swift packages or asset conversion. Deployment target is iOS 18; Xcode 27.2 and iOS 27.2 simulator are the tested environment. Physical-device performance remains pending.

The former Expo/React Native proposal is superseded. The frozen TypeScript interface remains an integration reference and is not compiled into this app. See [integration](INTEGRATION.md) for the cost and options of bridging the teammate's engine.

## T09 local persistence

`LocalArchive.swift` defines the versioned app envelope; engine saves remain engine-owned JSON strings. `LocalSaveStore.swift` serializes checked Foundation file replacements and keeps a last-known-good backup. AppModel validates restoration, saves accepted commands and UI checkpoints, blocks actions until acknowledgement and archives completed runs before reset. See [local saving](LOCAL_SAVES.md).

## T08 presentation

`ServiceChoreography.swift` owns a decorative clock, two exclusive seats and sampled route poses. The renderer owns three independently animated actor roots, serves per-table food groups and presents Sam through a closer camera. `DialogueCard` provides cancellable typed text with full accessible content and motion-off behavior. No renderer callback reaches the engine. See [choreography](CHOREOGRAPHY.md).

## T07 connected campaign

AppModel owns the injected native engine, CampaignState, uncommitted checkpoints and selected plan/reply IDs. AppShell displays the four-month lifecycle with a separate committed feedback route. Model methods guard phase-sensitive actions and duplicate taps; native Back restores the appropriate uncommitted checkpoint. Forecast/review/result values come from the engine. See [navigation and state semantics](NAVIGATION.md).

## T05 scripted engine

Foundation-only `EngineTypes.swift` and `ScriptedEngine.swift` compile into the native target. `AppServices.makeEngine()` selects the implementation; the presentation preview provider is still separate until T07. State values use copy semantics, authored fixture outcomes and opaque private JSON. No render callback, wall clock, network or file I/O participates in outcomes. [Adapter guide](SCRIPTED_ENGINE.md) specifies lifecycle, save checks and integration limits.

## T04 native asset selection

`RestaurantAssets.swift` declares the current cast IDs (`sam`, `customer-a`, `customer-b`) and six food IDs. The renderer validates all nine selected character/clip combinations before reporting ready. The bundle contains 19 registered USDZ files; three worker derivatives are retired. [Selection and transforms](ASSET_SELECTION.md) document source art, pivots, palettes, conversion and motion limits.

Foods normalize by footprint width and use model bounds for stacked plate/food placement. Default scenes use three characters; Debug controls expand to six independent clones. Debug preview walking lanes remain inspection-only. The campaign uses the T08 seat-aware routes described above.

## T03 application boundary

`AppShell.swift` is the default entry view. `AppModel.swift` owns the typed navigation path, load state and temporary selections. `CampaignData.swift` defines a UI-facing `CampaignDataSource` protocol and `AppServices` selection point; `ScreenComponents.swift` supplies reusable native cards, safe-area actions and the restaurant viewport. The T02 `RestaurantPreview` is retained as a Debug design tool.

`CampaignDataSource` loads typed sample presentation data; it is not the full frozen `RushHourEngine` interface. T05 will add the real scripted commands/state and map their outputs at this boundary. No money, score, month advancement or private engine state is invented in views. [Navigation](NAVIGATION.md) documents the exact behavior.

## T02 files and planned engine boundaries

| Area | Location | Responsibility |
| --- | --- | --- |
| App entry | `ios/RushHour/RushHourApp.swift` | SwiftUI lifecycle and light appearance |
| Preview UI | `ios/RushHour/RestaurantPreview.swift` | Welcome/service/decision composition, sample replies, loading/retry and diagnostic sheet |
| Theme | `ios/RushHour/RushHourTheme.swift` | Palette, layout constants, primary button and eyebrow; exported in `docs/design/tokens.json` |
| UI checks | `ios/RushHourUITests/CompositionTests.swift` | Preview journey, both sample replies and largest-text reachability with screenshots |
| Renderer | `ios/RushHour/RestaurantScene.swift` | Async bundled model loading, fixed room, independent character clones, playback controllers, paths, scene lifecycle |
| Runtime art | `ios/RushHour/Models/` | Nineteen self-contained USDZ files, no parent-folder references |
| Source art | `assets/native-source/` | Exact selected GLBs and external texture for later conversion |
| Engine reference | `src/contract/` | Preserved TypeScript contract and checksum |
| Planned engine | `ios/RushHour/Engine/` | Swift protocol, one factory selection point, scripted adapter now; teammate adapter later |
| Planned content | `ios/RushHour/Content/` | Versioned scenario data, dialogue, stable event IDs and presentation cues |
| Planned services | `ios/RushHour/Services/` | Serialized campaign commands and versioned local saves |
| Planned component expansion | `ios/RushHour/Components/`, `Theme/` | Expand the existing RushHourTheme and controls as real screens need them |

Rows marked Planned do not exist yet. T03 adds the app router and presentation data source described above; the legacy three-state design preview still uses local view state. Do not create empty implementations to imply the campaign is complete.

```mermaid
flowchart TD
  UI[SwiftUI screens] --> Service[Campaign service]
  Service --> Adapter[Swift engine protocol and selected adapter]
  Adapter --> State[Campaign state and scene snapshot]
  State --> UI
  State --> Scene[RealityKit scene controller]
  Cues[Presentation cues by stable event ID] --> Scene
  Service --> Save[Versioned local JSON save service]
```

## Game clock and presentation clock

Only accepted adapter commands advance the campaign. Renderer time controls decorative movement; it never computes money, selects story outcomes or commits a choice. Prevent overlapping advance calls and double submissions. Preserve engine-private state unchanged inside a documented versioned save envelope. Store presentation cursor metadata separately within that envelope so resume cannot repeat a confirmed choice.

In T01, the main-actor scene controller owns all entities, playback controllers and the SceneEvents.Update subscription. Mode changes stop prior controllers before rebuilding characters. Reload removes anchors and subscriptions before rebuilding. Concurrent reloads are guarded. Detach cancels loading and clears references. Inactive scenes pause playback and skip movement updates; Reduce Motion also freezes decorative movement. T02 independently pauses playback and path time while the decision composition is open. Welcome selects idle and service selects walk. This presentation state never calculates a game outcome. Whole-app lifecycle and memory profiling remain QA work.

## Rendering and animation

USDZ files each contain one selected source clip. RealityKit may expose multiple animation resources for separate model parts; play the resources on the cloned character together. Models are loaded once, then cloned recursively. UI diagnostics refresh once per second rather than publishing every rendered frame. The reported FPS is the scene update rate, not an Instruments GPU benchmark.

The current room uses original checker tiles, walls, window, door, awning, menu board and table mats, with Kenney tables, chairs, counters, plant and six food props. No bitmap backdrop or generated art is used. The fixed 35-degree camera looks at `[0, 0.3, 0]` from `[4.8, 6.2, 8.4]`. Models normalize by visual bounds, center on X/Z and ground on Y. Heights in scene units: each character 0.95, tables 0.60, dining chairs 0.75, counters 0.70, plant 0.83; the Sit diagnostic chair remains 0.65. USD Y-up/meters metadata is preserved. [Composition and zones](design/PORTRAIT_COMPOSITION.md) document the room. T08 replaces the simple preview paths with seat-aware choreography.

If a backdrop is introduced later, match its camera, floor and lighting and retain 3D foreground objects for depth. A flat image alone cannot correctly occlude actors.

## Errors, access and dependencies

Missing models or animations produce a readable retry state rather than a silent blank scene. The preview uses native buttons, text and toggle labels. T02 checks largest-text layout and interaction in the three preview states on two simulator sizes. Full-campaign accessibility, VoiceOver and Reduce Motion device QA are still pending. Campaign information must remain understandable without motion or color.

Supabase Swift and resolved dependencies support optional account sign-in; see [account setup](ACCOUNT_SETUP.md) and the dependency register. Apple SDK frameworks, fonts and symbols are recorded in the dependency register; Kenney assets retain their original notices. Optional macOS USD authoring tools are outside the Xcode build. New dependencies require recorded purpose, version, license source and validation before use.

## Expanded scope, November 28

`AuthManager` contains Supabase OAuth/email OTP and its Keychain-backed session; `AuthScreen` offers guest play and does not change campaign files. Provider setup/live verification are pending. Situation selection is catalog data; all currently share the same authored story. `EarlierMonthRestarting` is an optional native capability, with scripted replay implemented by the current adapter. No TypeScript contract change is assumed. See [expanded scope](EXPANDED_SCOPE.md).
