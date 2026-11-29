# RushHour verification record

Separate foundation checks from app acceptance. A passing repository check does not prove the game works on a phone.

## Foundation checks

| Check | Current evidence |
| --- | --- |
| Source interface agreement | Both Word interface blocks match; frozen SHA-256 recorded |
| Asset source audit | Full source files and all 383 GLBs hashed; repeat inventory check passed |
| Animation metadata | 20 rigged models with 32 named clips each; worker idle/walk/sit loaded in native simulator during T01; other clips untested |
| License preservation | Three original notices copied byte-for-byte; hashes recorded |
| Change coverage guard | Test rejects a staged file absent from a staged record |
| Staged versus working log | Test rejects a log entry that was edited but not staged |
| Contract mutation guard | Test rejects an extra byte in the frozen interface |
| Log result validation | Test rejects an unsupported result label |
| Commit attribution | Plain commit accepted; AI co-author trailer rejected |
| Happy path guard | Complete staged fixture accepted |
| Skill copies | All three Codex/Claude copies match |

Reproduce guard tests with `python3 -m unittest discover -s tools/tests -v`. Source inventory checks require the original packs; ordinary clone validation does not. The change record stores final command results and any temporary tool/dependency setup.

## T02 preview evidence

The UI target checks welcome → service → decision, both sample replies, real scene readiness, and reachable primary actions at accessibility XXXL. Screenshot review caught a cramped masthead after the first passing interaction run; stacking the brand/Preview control fixed it. [The final record](evidence/T02/validation.json) identifies tested devices, results, exact captured frames, limitations and source hashes. Physical-device behavior and campaign acceptance remain separate.

## T03 navigation evidence

New checks cover the complete preview route sequence, native Back, selection retention/replacement, a fresh-preview reset, disabled plans/actions, History, temporary Settings preference, content retry/empty/loading states and actual scene-loader retry. Accessibility XXXL traverses the new route sequence. [T03 evidence](evidence/T03/validation.json) records tested devices, source hashes, screenshots and any corrected failures. The T02 tests remain available through the design-preview launch argument.

## T04 asset checks

[Asset evidence](evidence/T04/validation.json) records three cast variants, idle/walk/sit selection, three/six clones, pause/resume, reload and real palette/prop screenshots. Four focused converter regression checks cover duplicate display-name repair, accepted registered assets, hidden/unregistered bundle files and palette corruption. The initial fries import failure is retained in the change record; the repair does not edit original geometry or keyframes.

## T05 adapter acceptance

Run `sh tools/check_engine.sh` for three golden replays, 256 fixture paths, every-phase JSON resume, invalid input/phase checks, deterministic results and unknown private JSON retention. This compiles the same Foundation-only source as Xcode, without external packages. It does not claim final story consistency, UI wiring, on-disk saves or production engine compatibility. See [T05 evidence](evidence/T05/validation.json).

## T06 story acceptance

The same engine-check command now validates chapter fields/lengths, both supported plans, prior-choice callbacks, immediate replies, plan/decision review combinations and three endings across 256 paths. Three full generated transcripts were editorially reviewed. Old content-version saves are rejected. [T06 evidence](evidence/T06/validation.json) distinguishes content validation from future screen-layout and device tests.

## T07 connected campaign checks

`sh tools/check_campaign.sh` covers actual app-model lifecycle, Back restoration, selection/disabled behavior, duplicate commands, home/resume, fresh-season reset and availability failures. Updated navigation UI checks exercise all four months and results, plus accessibility XXXL and loading/scene recovery. [T07 evidence](evidence/T07/validation.json) records actual outcomes and screenshots. Existing design/asset UI tests remain separate, unchanged.

## iOS acceptance checklist

T01 simulator build/visual/control results are in [native build notes](NATIVE_BUILD.md). The following full-app or physical-device gates remain **not run**:

- T01 converted USDZ loading, materials and animation clips on a physical iPhone.
- Full-campaign small/large safe-area layouts, keyboard and bottom sheets. T02 preview screens have their own limited simulator checks.
- Large text through the whole campaign. Manual VoiceOver review was removed from T10 at the owner’s request and remains unverified.
- Reduce Motion with identical information and choices.
- All authored choice paths terminate and replay identically.
- Duplicate choice taps cannot apply an outcome twice.
- Local save/resume at each phase; interrupted write and corrupt save handling.
- Offline launch and play; no account or voice dependency.
- Ten-minute completed 3D scene performance and repeated background/resume.
- Replay/history preservation and explicit data deletion behavior.

For each device run record build/commit, device, OS, reproduction steps, expected/observed result and evidence path. Keep large recordings outside Git unless intentionally versioned; link their retained location in the change record. Do not check these items merely because an implementation or test script exists.

## T08 presentation checks

Run `sh tools/check_choreography.sh` for route clearance, distinct seats, speed limits and the paused/background/reduced-motion clock. UI checks `testServiceChoreographyAndSpeaker` and `testMovementOffDialogue` cover served-state captions, background return, full accessible dialogue, motion-off choices and unchanged October cash. Recheck `testJourneyBackAndSelections`, `testLargestTextNavigation` and `testFeedbackRestaurantLoads` after shared-card changes. Evidence and remaining physical-device gates are in [T08 validation](evidence/T08/validation.json).

## T09 local storage checks

Run `sh tools/check_persistence.sh` for the actual file store/model round trips, failure retry, version protection, backup preservation, stale writers and three real child-process interruptions. `PersistenceTests` uses unique isolated save profiles for kill/relaunch transitions, history, recovery and movement preferences. Old navigation tests use memory-only mode. See [T09 evidence](evidence/T09/validation.json). Do not run storage fixtures against the player namespace.

## T10 simulator checkpoint

See [simulator QA](SIMULATOR_QA.md) for historical evidence and deferred findings. T10 is complete under the owner-approved simulator scope; offline, large text, contrast, touch targets and system Reduce Motion were confirmed by owner report, not independently reproduced. iOS 18 and physical-iPhone testing were removed from T10 and remain unverified.

## T09A expanded scope checks

The scripted engine and persistence checks cover all 15 situation IDs, deterministic shared outcomes, earlier-month replay, save/relaunch and preserved completed history. iPhone simulator UI checks cover guest entry without config, grouped situation selection, restart confirmation, notice display and 3D screens. Apple/Google sign-in and account deletion remain open. Offline simulator play was checked by owner report; physical-device performance was removed from T10 and remains unverified. The owner confirmed simulator email-link sign-in, restoration and sign-out; manual VoiceOver review was removed from T10 and remains unverified. See [account setup](ACCOUNT_SETUP.md), [expanded scope](EXPANDED_SCOPE.md) and [simulator QA](SIMULATOR_QA.md).
