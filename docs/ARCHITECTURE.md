# RushHour application architecture

Keep scripted game state, 3D presentation and native app controls separate so the teammate can replace game rules without rebuilding screens or animations.

## Selected native stack

The owner selected native Swift on November 17, 2026. The app is SwiftUI plus RealityKit, using a non-AR ARView with a fixed perspective camera. Open `ios/RushHour.xcodeproj`. The shared RushHour scheme builds without npm, CocoaPods, Swift packages or asset conversion. Deployment target is iOS 18; Xcode 27.2 and iOS 27.2 simulator are the tested environment. Physical-device performance remains pending.

The former Expo/React Native proposal is superseded. The frozen TypeScript interface remains an integration reference and is not compiled into this app. See [integration](INTEGRATION.md) for the cost and options of bridging the teammate's engine.

## Current files and planned boundaries

| Area | Location | Responsibility |
| --- | --- | --- |
| App entry | `ios/RushHour/RushHourApp.swift` | SwiftUI lifecycle and light appearance |
| Preview UI | `ios/RushHour/RestaurantPreview.swift` | Portrait controls, loading/retry, animation selection and diagnostics |
| Renderer | `ios/RushHour/RestaurantScene.swift` | Async bundled model loading, fixed room, independent character clones, playback controllers, paths, scene lifecycle |
| Runtime art | `ios/RushHour/Models/` | Seven self-contained USDZ files, no parent-folder references |
| Source art | `assets/native-source/` | Exact selected GLBs and external texture for later conversion |
| Engine reference | `src/contract/` | Preserved TypeScript contract and checksum |
| Planned engine | `ios/RushHour/Engine/` | Swift protocol, one factory selection point, scripted adapter now; teammate adapter later |
| Planned content | `ios/RushHour/Content/` | Versioned scenario data, dialogue, stable event IDs and presentation cues |
| Planned services | `ios/RushHour/Services/` | Serialized campaign commands and versioned local saves |
| Planned design system | `ios/RushHour/Components/`, `Theme/` | Reusable accessible SwiftUI controls and tokens |

Only the first six rows exist in T01. Do not create empty implementations to imply the campaign is complete.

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

In T01, the main-actor scene controller owns all entities, playback controllers and the SceneEvents.Update subscription. Mode changes stop prior controllers before rebuilding characters. Reload removes anchors and subscriptions before rebuilding. Concurrent reloads are guarded. Detach cancels loading and clears references. Inactive scenes pause playback and skip movement updates; Reduce Motion also freezes decorative movement. Whole-app lifecycle and memory profiling remain QA work.

## Rendering and animation

USDZ files each contain one selected source clip. RealityKit may expose multiple animation resources for separate model parts; play the resources on the cloned character together. Models are loaded once, then cloned recursively. UI diagnostics refresh once per second rather than publishing every rendered frame. The reported FPS is the scene update rate, not an Instruments GPU benchmark.

The current room uses 3D floor/walls, two tables, chairs, counter, plant and a simple green board. It has no image backdrop or generated art. The camera has a fixed 35-degree field of view, looks at `[0, 0.3, 0]` from `[4.8, 5.8, 7.6]`, and does not rotate. Models normalize by visual bounds; worker height 0.95, tables 0.68, chairs 0.65, counter 0.85 and plant 0.9 scene units. USD Y-up/meters metadata is preserved. T02 refines proportions, lighting and framing; T08 replaces the simple preview paths with seat-aware choreography.

If a backdrop is introduced later, match its camera, floor and lighting and retain 3D foreground objects for depth. A flat image alone cannot correctly occlude actors.

## Errors, access and dependencies

Missing models or animations produce a readable retry state rather than a silent blank scene. The preview uses native buttons, text and toggle labels. VoiceOver, large text and Reduce Motion device QA are still pending. Campaign information must remain understandable without motion or color.

No third-party runtime software is installed. Apple SDK frameworks, fonts and symbols are recorded in the dependency register; Kenney assets retain their original notices. Optional macOS USD authoring tools are outside the Xcode build. New dependencies require recorded purpose, version, license source and validation before use.
