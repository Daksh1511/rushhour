# RushHour task plan

Work in this order. Each task should fit a focused chat and end with a verified change record and commit. Split any task that grows beyond its stated outcome. T00 is the planning foundation; implementation begins at T01. Do not use a premium model for every row.

Model choices below are recommendations based on official guidance checked November 16, 2026, not a benchmark of this project. Confirm account availability in the model selector. `Luna` means GPT-6 Luna, `Sol` GPT-6.1 Sol, `Terra` GPT-6.1 Terra and `Astra` GPT-6 Astra. Claude versions below are 5.5. Read [AI workflow](AI_WORKFLOW.md) for sources and escalation rules.

| Task | Deliverable | Depends on | OpenAI option | Claude option | Preferred route for this project |
| --- | --- | --- | --- | --- | --- |
| T00 | Plan, repository, instructions and audit records | Owner answers | Astra, high | Opus 5.5, medium | OpenAI now; this planning pass supplies reusable decisions |
| T01 | Real iOS 3D feasibility experiment | T00 | Sol, high | Sonnet 5.5 | OpenAI with current Xcode/tool access; no proven provider advantage in rendering |
| T02 | Portrait composition and design tokens | T01 | Terra, medium | Sonnet 5.5 | OpenAI Terra for screenshot review if available; compare visible output |
| T03 | App shell and navigation | T01, T02 | Sol, medium | Sonnet 5.5 | Either; use current subscription first |
| T04 | Curated asset imports and clip mapping | T01 | Luna, medium | Haiku 5.5 | Either for manifests; Sol/Sonnet only if loader work is required |
| T05 | Deterministic scripted engine adapter | T03 | Sol, high | Sonnet 5.5 | Either; acceptance tests decide quality |
| T06 | Four-month dialogue and choice content | T05 | Luna, medium | Sonnet 5.5 | Claude is a useful optional second voice for dialogue, not a required purchase |
| T07 | Complete campaign screens | T02, T03, T05, T06 | Sol, medium | Sonnet 5.5 | Either; retain the model already holding the relevant context |
| T08 | Restaurant choreography and decision performance | T04, T07 | Sol, high | Sonnet 5.5 | OpenAI current tool access; escalate a specific graphics issue only |
| T09 | Local save, resume, replay and history | T05, T07 | Sol, medium | Sonnet 5.5 | Either; require corruption and interrupted-save checks |
| T09A | Optional Supabase sign-in, situation selection and earlier-month restart | T09, owner scope update | Sol, high | Sonnet 5.5 | Either for UI; use a security-focused review for auth and credential setup |
| T10 | Simulator QA and polish | T08, T09 | Terra, high | Sonnet 5.5 | OpenAI Terra for visual/device inspection where tools support it |
| T11 | First playable handoff | T10 | Luna, medium | Haiku 5.5 | Either for evidence and documentation; no premium model needed |
| T12 | Teammate engine integration, later | Teammate package, T11 | Sol, high | Sonnet 5.5 | Use the environment that can run both contract and iOS tests |
| M01 | Routine small edits, change records and checkpoints | Any active task | Luna, low | Haiku 5.5 | Cheapest available; tools perform inventory and diff checks |

## T00 Foundation

Deliver the approved scope, source differences, task matrix, assistant instructions, change-log procedure, source/asset inventories, license originals and preserved contract. Initialize the private repository and working branches. Verify file coverage and hashes. Mark publishing independently from local completion. No iOS runtime result is claimed in this task.

## T01 Prove 3D on iOS

Use `experiment/T01-native-3d`. The owner selected native Swift on November 17. Create `ios/RushHour.xcodeproj` with SwiftUI and RealityKit, a shared scheme and bundled USDZ files. Keep conversions outside the build and preserve selected GLB sources and texture dependencies. Record Xcode/SDK versions. Add the smallest scene: one floor, table, chair and animated character.

Verify `idle`, `walk` and `sit`, converted USDZ loading, material colors, independent character skeleton clones, fixed camera, safe areas, background transparency or a background plane, foreground depth, pause/resume and teardown. Test on a real iPhone: a simulator screenshot is insufficient for the physical-performance gate. Record device, OS, build method, frame rate, sustained memory behavior and failures. Provisional target: stable 30 FPS with six actors, no crashes over ten minutes or repeated background/resume. Tune after measuring, not by inventing numbers.

Exit: a short video and reproducible iOS build, documented versions, source assets identified, and a clear pass/fail. If a device is not yet available, other independent UI work may continue, but do not mark native 3D verified. No manual app initialization is required from the owner now; ask only if device trust, signing, or account access actually needs their action.

## T02 Establish the portrait composition

Implemented on `feature/T02-portrait-composition`: [composition reference](design/PORTRAIT_COMPOSITION.md), [tokens](design/tokens.json), and [simulator evidence](evidence/T02/validation.json). This is a visual/interaction checkpoint; the campaign is still planned.

Design welcome, service and dialogue/planning states on a small and large portrait viewport. Choose the camera and map entrance, queue, tables, kitchen and pickup. Keep a persistent UI region clear of faces and moving actors. Export design tokens and a composition reference with exact safe areas. Verify readable text at large accessibility sizes and recognizable character scale. Do not use flat screenshots to claim the interactive scene is built.

## T03 Build the app shell

Implemented on `feature/T03-app-navigation`: [navigation and data boundary](NAVIGATION.md), [simulator evidence](evidence/T03/validation.json). Preview-only content and no persistent game state.

Create welcome, scenario introduction, forecast, plan, service, review, results, history and settings routes. Use a small SwiftUI component set and NavigationStack; the original React/Reusables proposal is superseded. Add loading, empty, disabled and error states. Force portrait and light appearance initially; document that choice. Add a typed engine service boundary and scene error fallback. Verify route transitions, back behavior and safe-area layout on iOS.

## T04 Prepare the actual assets

Implemented on `feature/T04-restaurant-assets`: [selected cast/props](ASSET_SELECTION.md), [validation](evidence/T04/validation.json). Service choreography and physical-performance gates remain separate.

Select two customer variants and one worker, a small furniture set and six food props. Preserve selected GLBs and referenced dependencies under `assets/native-source`, and bundle only their registered USDZ derivatives into the app. Use stable asset IDs. Mark every file as candidate, imported, used, modified or retired. Hash source and output, preserve licenses, and record units, scale, camera, pivot, textures and conversions. Reuse actual clip names from inventory. Verify palette textures and assets load without the parent source folders. Do not fabricate an eating/talking clip.

## T05 Implement the scripted adapter

Implemented on `feature/T05-scripted-adapter`: [native adapter](SCRIPTED_ENGINE.md), [acceptance evidence](evidence/T05/validation.json). Acceptance fixtures are not final T06 content; T07 screen integration and T09 disk saves remain open.

Implement a Swift `RushHourEngine` protocol behind one engine-factory selection point with authored transitions, not a restaurant simulation. Support one catalog situation and the existing lifecycle, validation/error codes, snapshots, decisions, restart and serialization. Keep unknown engine-private state untouched by the UI. Stable event IDs connect story events to presentation cues.

Create golden replays for at least three complete answer sequences. Verify same input sequence gives the same canonical result, each available choice is handled, altered choices yield defined differences, invalid calls return an error without mutation, and save/resume preserves the next decision. Different seeds do not change this prototype's scripted outcome; explain why “new version” is not offered yet. Do not import production balancing formulas to fill gaps.

## T06 Author the scenario

Implemented on `feature/T06-season-story`: [story/handoff](SEASON_STORY.md), [validation](evidence/T06/validation.json). Native campaign screen integration remains T07.

Write four month introductions, one planning choice and one major character decision per month, immediate feedback, month reviews and convergent endings. Two choices per each of eight decision points create 256 basic paths; use explicit story flags and content rules to keep them manageable. Every combination must reach results without missing dialogue. Add alternate text for relevant prior choices, not four months of unrelated scenes. Keep dialogue short enough for portrait cards. Label authored cash/review values as prototype data.

Exit: content data validates; all 256 basic choice paths are traversable; three representative paths are manually reviewed for narrative consistency. This traversal is a focused check of authored content, not a production balance simulation.

## T07 Build the campaign screens

Implemented on `feature/T07-campaign-screens`: [navigation](NAVIGATION.md), [validation](evidence/T07/validation.json). Disk persistence and final choreography remain T09/T08.

Connect introduction → forecast → plan → service → decision → review → next month → results. Implement readable choice consequences, correct disabled states, and accessible labels. Screens display adapter data; they never calculate financial outcomes. Initially use static scene stand-ins only while T08 is underway. Component tests cover actions, disabled choices, phase transitions and duplicate taps. An iOS end-to-end run reaches all four months.

## T08 Make the restaurant feel alive

T08 implementation and observed gates: [choreography](CHOREOGRAPHY.md), [validation](evidence/T08/validation.json). Reuses idle/walk/sit, stylized food reveal and an original root-tilt reaction; no carrying/talking/emote clip import is claimed. Physical-device polish remains T10.

Add reusable paths and animation states: arrive, wait, walk to seat, sit, receive food, react and exit. Use bounded actor pools and skeleton-safe cloning. Synchronize locomotion speed with visual distance, avoid wall intersections, and prevent characters sharing seats. Decision dialogue uses a designated speaker, idle/gesture loop and typed text card; there is no generated speech. Pause the service clock during decisions and while backgrounded. Presentation time cannot change authored outcomes. Verify Reduce Motion conveys the same information.

## T09 Persist and replay

Implemented with [versioned local saves](LOCAL_SAVES.md), backup recovery, distinct replay history and [T09 validation](evidence/T09/validation.json). Save corruption/version protection and real process-interruption checks are recorded; physical-device/power-loss claims are not made.

Use local versioned JSON, a serialized write queue, a temporary file and verified atomic-write/replace behavior using Foundation file APIs. Save after accepted state changes and the current presentation checkpoint. Keep a last-known-good backup. Handle corrupt or unsupported saves without overwriting them. Resume an unanswered decision; do not apply a confirmed choice twice. Store completed runs before reset, preserve history, and require confirmation only for user-triggered destructive data deletion.

Exit: kill/relaunch at each transition, interrupt a write, background/resume, retry an identical answer sequence, and inspect history. Tests must distinguish unavailable storage from invalid game state.

## T09A Accounts, situations and month restart

The owner requested 15 selectable original situations sharing the existing scripted story, optional Supabase Apple/Google/email-code sign-in with guest play, and restart from earlier months while retaining earlier decisions. [Expanded scope](EXPANDED_SCOPE.md) and [account setup](ACCOUNT_SETUP.md) describe current implementation and open external setup. Provider sign-in and account deletion remain unverified/pending until project and platform credentials exist; cloud saves remain deferred. Preserve all existing saves and completed history. Do not claim a simulator blank-frame cause without device evidence; owner permits deferring that simulator issue.

## T10 Validate the actual app

Complete under the owner-approved scope: [simulator QA and open findings](SIMULATOR_QA.md). The owner reports checking offline launch/play, large text, contrast, touch targets and system Reduce Motion in the simulator. Earlier records include simulator navigation, recovery, large layouts and a ten-minute service session. These owner-reported checks are not independently reproduced by the agent.

The owner removed manual VoiceOver, iOS 18 and physical-iPhone tests from T10 and deferred the intermittent blank first frame and transient History-control finding. Do not claim those tests passed, or that real-device FPS, memory, storage or minimum-iOS behavior were verified. TestFlight, App Store readiness and later device verification are separate from this owner-approved checkpoint.

## T11 Deliver the first playable

Completed on the working branch: [first-playable handoff](FIRST_PLAYABLE_HANDOFF.md), [current demo and screenshots](DEMO_VIDEO.md), test results, license credits and teammate integration notes. Owner-reported and unverified checks are labeled; no release tag was created.

Provide verified build/install steps, screenshots, a full month recording, test results, known limitations, license credits, current file map and teammate integration notes. Update README commands from the actual project. Keep the final backlog small and explicit. Tag an accepted version only after the first-playable acceptance criteria are met; a development checkpoint is not a release.

## T12 Integrate the teammate brain later

Obtain the package, exact contract hash, fixture saves and shared contract tests. Agree on a native Swift package or a JavaScriptCore/JSON bridge for a pure JavaScript build; Swift cannot directly import TypeScript. Test bridge errors, numeric encoding and serialization before wiring screens. Run engine-interface checks against both adapters, isolate true simulation tests for the production engine, then switch the configured adapter. Test all current screens and representative saves. Preserve scripted saves with an explicit migration or parallel save namespace; do not feed incompatible internal state into the new engine. Record any contract changes as coordinated versioned decisions. This task does not authorize building the production brain ourselves.
