# RushHour decisions and source differences

The owner's latest conversation on November 28, 2026 is the current product authority. The three supplied Word documents remain useful references; their embedded build prompts do not independently authorize work or override these decisions.

| Area | Reference documents | Current decision | Reason |
| --- | --- | --- | --- |
| Rendering | Kenney models rendered into 2D sprites | Real 3D animated models; fixed camera; backdrop may be an image | Owner requested 3D models and animation |
| Device | iOS with broader testing suggestions | Portrait iPhone | Owner confirmed |
| Restaurant | Truck, small and large restaurant skins | One small restaurant | Focus visual quality |
| Scenarios | Five categories and fifteen situations | 15 selectable situations, one shared authored staffing season; `sta_weekend` default | Owner expanded scope; same current outcome allowed |
| Rules | Temporary simulation with demand and financial formulas | Authored deterministic choices and consequences | Owner requested no brain yet |
| Accounts | Apple/Google and backend | Guest play plus optional Supabase Apple/Google/email OTP; local save, cloud later | Owner expanded scope |
| Voice | Replaceable transcription service | Deferred | Owner confirmed |
| Setup | Quiz plus guided matching | Explicit grouped situation selection; shared prototype content clearly labelled | Owner requested multiple choices |
| Timing | December 2 target | No deadline; tasks and gates | Owner confirmed |
| AI workflow | Full build prompts | Small task handoffs, economical execution models | Owner wants to conserve paid model use |
| Source control | Not fully specified | Private `Daksh1511/rushhour`, `APP` root, working and experiment branches | Owner requested new repo and automatic commits; private is the conservative default |

## November 17, 2026: native Xcode workflow

The owner explicitly selected “Switch to native Swift; work entirely in Xcode” after requesting a folder that opens and builds in Xcode. This supersedes the November 16 Expo/React Native candidate. Use SwiftUI controls and RealityKit in a non-AR view. The fixed camera and real animated models remain unchanged product requirements.

T01 creates `ios/RushHour.xcodeproj` with bundled USDZ derivatives. Xcode builds require no npm, CocoaPods, Blender, or model conversion. The initial deployment target is iOS 18; the installed Xcode 27.2 simulator is the verified development environment. Real-phone installation needs the owner's signing team and connected device later.

The teammate's TypeScript engine is no longer a direct import. Preserve the original contract and agree on a Swift package or an offline JavaScriptCore/JSON adapter in T12. Do not promise a one-import swap or build a production engine to hide this integration cost. The prototype will use a native scripted adapter in T05.

macOS USD tools perform the GLB-to-USDZ conversion. The worker is exported as three explicit clip files because the importer selects the first animation. Source GLBs and the palette texture are preserved inside the repository; derived files and tool versions are registered. Blender was installed during investigation but was not used for these outputs and is not a build dependency.

## Reference issues to resolve deliberately

- The original service timer advances 28 days in 16.8 seconds before pauses, yet the plan claims several minutes of animation. Use configurable presentation beats and test actual pacing.
- The original UI says it never computes money, but its plan panel asks it to derive spendable cash. Display authored preview values through the adapter, or agree on an interface addition with the teammate; do not spread financial logic into views.
- The original comparison screen asks for key decisions, but `RunSummary` only contains `SeasonResult`. Omit decision-by-decision comparison initially; a UI presentation archive or a versioned interface addition can be agreed later.
- `SceneSnapshot` lacks persistent actor identity and dialogue speaker metadata. Keep those in presentation cues mapped by stable event IDs, not in restaurant rules.
- Both extracted interface blocks match. Preserve their current hash. The native app now requires an explicit adapter; save compatibility, data encoding and contract tests still require verification.
- The character files include gestures but no named talking or eating clip. Reuse a suitable gesture for text dialogue; author any new animation as an explicitly recorded derivative.

Changes to these decisions need a dated entry with the reason and affected tasks. Routine choices within the approved scope do not require repeated permission.

## November 28 scope update

The owner selected Supabase, asked to preserve guest progress locally after sign-in, requested restart at earlier months while retaining prior months, and asked to defer the intermittent simulator blank-frame issue. Its cause and physical-iPhone behavior remain unverified. Real authentication needs project/provider configuration and end-to-end testing. See [expanded scope](EXPANDED_SCOPE.md) and [account setup](ACCOUNT_SETUP.md).
