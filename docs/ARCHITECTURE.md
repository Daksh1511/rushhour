# RushHour application architecture

Keep three systems separate: the scripted game state, the 3D presentation, and native app controls. This lets a teammate replace game rules without rebuilding the screens or character animation.

## Candidate stack

Use Expo with React Native, TypeScript strict mode and Expo Router; evaluate native React Three Fiber, Expo GL and Three.js in T01. React Three Fiber documents React Native imports and GLB support through Expo GL/Asset, and warns that simulator graphics can differ from a physical iPhone. Package compatibility and physical rendering remain experimental until T01 passes. [Official installation guidance](https://r3f.docs.pmnd.rs/getting-started/installation).

Use a small state container for campaign state and separate transient presentation flags. Start without an account backend, network service or runtime language model. Save plain JSON locally. Prefer existing native accessibility controls for decisions rather than making all input occur inside a 3D canvas.

## Boundaries

```mermaid
flowchart TD
  UI[Native screens and controls] --> Service[Campaign service and engine index]
  Service --> Adapter[Scripted engine now or teammate engine later]
  Adapter --> State[CampaignState and SceneSnapshot]
  State --> UI
  State --> Scene[Scene controller and 3D renderer]
  Cues[Presentation cues by stable event ID] --> Scene
  Service --> Save[Versioned local save service]
```

- `src/contract/`: supplied public TypeScript interface and checksum; no screen-specific fields.
- `src/engine/index.ts`: sole selection point for `scripted` or `real` implementation.
- `src/engine/scripted/`: pure state transitions, authored outcomes, phase validation and save interpretation.
- `src/content/`: versioned scenario beats, dialogue and presentation cues. Numeric consequences are consumed only by the engine adapter.
- `src/services/campaign.ts`: serializes player commands, stores accepted engine state, and requests saves.
- `src/services/saves.ts`: storage I/O, queueing, backup, error handling and migration boundaries.
- `src/scene/`: camera, actor pool, rig cloning, paths, animation mixer and scene lifecycle. It consumes state and emits no financial or story outcomes.
- `src/components/`, `src/theme/`, lowercase `app/`: accessible native views and routes.

These paths are planned unless already present. Do not add empty implementations that pretend a task is complete.

## Game clock and presentation clock

Commands advance the game only through the adapter. The renderer plays a presentation beat and reports that it finished; the campaign service decides whether to offer Continue or advance to the next checkpoint. Prevent overlapping advance calls and double decision submission. Pause on major dialogue, app backgrounding and relevant overlays. Dispose mixers, listeners and GPU resources when the scene ends.

Record stable presentation checkpoints separately from engine-private data. `CampaignState.internal` belongs to the selected engine and is passed through unchanged. Where the UI needs a resume cursor, store it in a separate versioned UI save record keyed to campaign/run, or a documented outer application envelope containing the untouched engine SaveFile. Atomic updates must keep those records consistent.

## Rendering composition

A static background cannot occlude a 3D actor correctly by itself. Use 3D foreground tables and counters, or explicit tested occlusion geometry, where a character moves behind objects. Align the ground, orthographic camera and backdrop. Bake lighting into the background only after locking the camera. Do not combine moving camera perspective with a flat baked room.

Imported character instances need separate skinned skeletons and animation mixers. Share immutable geometry/materials only when safe. Keep motion in renderer-managed frame callbacks or mixer updates; avoid per-frame React state updates. Begin with six actors, then measure before increasing counts.

## Error and accessibility behavior

Show a static restaurant view and a readable retry message if a model fails to load; preserve campaign state. Never claim the static fallback satisfies 3D QA. Native text conveys queues, outcomes and speaker dialogue. Reduce Motion replaces decorative paths with brief transitions while leaving choices and information intact.

## Dependency discipline

T01 selects compatible versions and commits the lockfile. Each addition includes version, upstream license source, copied notice if required and purpose in `docs/LICENSES.md` or its machine-readable register. The current list is planned software, not an installed or license-cleared dependency list. No paid assets, API billing or new subscriptions are necessary for the foundation.
