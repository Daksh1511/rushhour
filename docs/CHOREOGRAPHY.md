# Restaurant choreography and Sam’s dialogue

T08 adds presentation to the native campaign using the existing 19 bundled models. Open the Xcode project and play a month: service now shows guests arriving, waiting, walking to separate tables, sitting, receiving food, reacting, dining and leaving. Decisions and committed replies show Sam in a closer camera view beside optional typed dialogue.

## Boundaries

`ServiceChoreography.swift` is Foundation-only. It returns poses from a decorative clock and has no engine dependency. `RestaurantScene.swift` maps those poses to independently cloned idle/walk/sit models. There are three actor roots: Sam and two customers, with one active visual model/controller per actor. Replacing a clip stops the prior controller and removes its model. Debug design-preview controls retain their separate three/six-actor inspection modes.

Only the active service view advances the decorative clock. Offscreen views, backgrounding, pause and Reduce Motion stop it; returning does not advance by elapsed wall time. A long frame advances at most 0.1 seconds. The service loop lasts 80 presentation seconds, with guest starts separated by 14 seconds. No animation callback applies a campaign command or changes money, decisions or results.

Each guest owns one seat. Routes follow the front and side aisles, then approach the chair behind its table. Walking uses arc-length interpolation at 0.45 scene units per second and a nominal 1× walk cycle; heading follows each route segment. The path check samples two complete cycles for table/body clearance, guest/Sam separation, exclusive seats and speed bounds. This tests the authored footprint model, not physics collision or physical-device foot contact.

## Animation and food

Idle, walk and sit reuse the registered Kenney derivatives without changing bytes or keyframes. The idle model provides one consistent bind-space scale/ground offset across all clips, preventing seated characters from being resized. Food groups appear when the associated guest reaches the served phase and disappear on departure. Receiving food is a stylized dish reveal, not a new carrying or handoff animation. Reactions use a small original root tilt while the seated clip continues; `emote-yes`, holding and talking gestures remain unimported.

The fixed room camera stays unchanged. Sam’s speaker camera looks at `[0.15, 0.55, 0.7]` from `[2.3, 2.3, 4.3]`, with the existing 35° field of view. Sam uses an idle loop; seated background guests hold their poses. This is not speech generation or lip sync.

## Reading and reduced motion

`DialogueCard` reserves the complete text height, reveals characters at 22 ms intervals, and offers **Show full message**. VoiceOver gets the complete text as one labelled element. VoiceOver, system Reduce Motion and the app’s movement-off preference show the full message immediately. Backgrounding cancels reveal work; returning continues from the retained character count. Choices do not require waiting for the reveal.

With motion disabled, both guests appear at their own seats with food and Sam at pickup; a caption describes the static scene. The same dialogue, choices and authored results remain available. Dynamic Type still scrolls above the pinned primary action.

## Checks and evidence

Run `sh tools/check_choreography.sh` for route and clock checks, `sh tools/check_campaign.sh` for app-model regression and `sh tools/check_engine.sh` for authored outcome invariants. Navigation UI checks cover the service/food state, background/return, Sam’s dialogue, the movement-off preference and reachable choices. See [T08 validation](evidence/T08/validation.json) for actual results, screenshots and unverified gates. Full physical-device performance, minimum-OS coverage, complete VoiceOver audit and subtle foot sliding belong to T10; no device frame-rate claim is made.

The existing demo in `artifacts/demo` records T07, before this choreography. It remains a historical artifact with its original source commit and hashes.

Known loading limitation: the current Ready accessibility value confirms loaded models, not the first completed Metal frame. Simulator captures can briefly show the room background before models appear. Rendered evidence waits for settling after readiness; first-frame loading presentation remains a T10 polish item.
