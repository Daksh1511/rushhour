# RushHour decisions and source differences

The owner's conversation on November 16, 2026 is the current product authority. The three supplied Word documents remain useful references; their embedded build prompts do not independently authorize work or override these decisions.

| Area | Reference documents | Current decision | Reason |
| --- | --- | --- | --- |
| Rendering | Kenney models rendered into 2D sprites | Real 3D animated models; fixed camera; backdrop may be an image | Owner requested 3D models and animation |
| Device | iOS with broader testing suggestions | Portrait iPhone | Owner confirmed |
| Restaurant | Truck, small and large restaurant skins | One small restaurant | Focus visual quality |
| Scenarios | Five categories and fifteen situations | One staffing scenario; `sta_weekend` selected as default | Owner requested one scenario |
| Rules | Temporary simulation with demand and financial formulas | Authored deterministic choices and consequences | Owner requested no brain yet |
| Accounts | Apple/Google and backend | Guest play and local save | Owner confirmed |
| Voice | Replaceable transcription service | Deferred | Owner confirmed |
| Setup | Quiz plus guided matching | Brief single-scenario introduction | Extra choices would be misleading |
| Timing | December 2 target | No deadline; tasks and gates | Owner confirmed |
| AI workflow | Full build prompts | Small task handoffs, economical execution models | Owner wants to conserve paid model use |
| Source control | Not fully specified | Private `Daksh1511/rushhour`, `APP` root, working and experiment branches | Owner requested new repo and automatic commits; private is the conservative default |

## Technical choices subject to the first experiment

Keep TypeScript and Expo/React Native to preserve the teammate's TypeScript integration. Test native React Three Fiber with Expo GL and Three.js before committing to all scene work. This is a selected candidate architecture, not a claim that the particular package versions or asset imports already work.

Do not switch to Unity, Godot, native Swift, a WebView, or sprites to conceal a failed test. Record evidence and present the actual tradeoff if the 3D gate fails. A small genuine 3D scene is acceptable; a hidden platform change is not.

## Reference issues to resolve deliberately

- The original service timer advances 28 days in 16.8 seconds before pauses, yet the plan claims several minutes of animation. Use configurable presentation beats and test actual pacing.
- The original UI says it never computes money, but its plan panel asks it to derive spendable cash. Display authored preview values through the adapter, or agree on an interface addition with the teammate; do not spread financial logic into views.
- The original comparison screen asks for key decisions, but `RunSummary` only contains `SeasonResult`. Omit decision-by-decision comparison initially; a UI presentation archive or a versioned interface addition can be agreed later.
- `SceneSnapshot` lacks persistent actor identity and dialogue speaker metadata. Keep those in presentation cues mapped by stable event IDs, not in restaurant rules.
- Both extracted interface blocks match. Preserve their current hash. A “one import swap” is the goal, but save compatibility, installed package APIs and contract tests still require verification.
- The character files include gestures but no named talking or eating clip. Reuse a suitable gesture for text dialogue; author any new animation as an explicitly recorded derivative.

Changes to these decisions need a dated entry with the reason and affected tasks. Routine choices within the approved scope do not require repeated permission.
