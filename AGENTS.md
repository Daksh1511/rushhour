# RushHour project instructions

Read `docs/STATUS.md` and the relevant task in `docs/TASKS.md`. Load other references only when needed. The owner's latest instructions override reference documents and this plan.

## Product boundaries

- Work inside `APP`, the repository root. Preserve the owner's source packs and Word files in the parent directory.
- First version: portrait iPhone, one small restaurant, 15 selectable situations sharing one scripted October–January season, guest play and optional Supabase account sign-in, local saves and real 3D animated characters with a fixed camera. No voice, cloud save or production simulation. Account configuration and live provider tests are still required.
- The same setup, content version and ordered choices must give the same game result. Render timing, wall clock and decorative motion cannot determine outcomes.
- Keep the UI independent of the engine. Build with SwiftUI and RealityKit in `ios/RushHour.xcodeproj`. Use a Swift engine protocol and one adapter selection point once implemented; TypeScript is a preserved integration reference, not directly importable Swift. Preserve `src/contract/rushhour-contract.ts`; record interface gaps in `docs/INTEGRATION.md` before proposing coordinated changes to the teammate.
- A static 2D image is a backdrop, not a substitute for the requested animated 3D models. Validate actual iOS rendering before expanding the app.

## Work and record keeping

- Select one bounded task and the least expensive adequate model from `docs/TASKS.md`. Do not claim to change models automatically. Use a stronger model only for a specific unresolved design or debugging issue, then return to the normal tier. Do not delegate unless the owner explicitly requests parallel agents.
- Prefer targeted searches and small file reads. Do not reload every original document, asset, historical log or dependency into every chat.
- For every changed repository file, add a record under `docs/changes/` with path, content change, reason, goal, checks and outcome. Include tiny edits, moves, asset imports and failed attempts. Exact content differences live in Git; do not duplicate whole files in the log.
- Record tests as passed, failed, blocked or not run. Never equate a command being added with its behavior being tested. Keep `docs/STATUS.md` short and current.
- Any imported or derived asset, clip, library, font, sound or icon needs provenance and a license record before it ships. Preserve third-party notices.

## Commit authorization

The owner explicitly authorized routine commits without asking again. At the end of each chat that changes files, inspect the diff, run relevant checks, update the change record, and commit the intended paths. Push completed commits to the configured private repository when authenticated. Do not make empty commits for read-only chats or unchanged days.

Use a logical message such as `Add monthly decision dialogue`. No generated-by text, model/vendor credit, or AI `Co-authored-by` trailers in commits or PR descriptions. Preserve legitimate human authors and required third-party attribution.

Use `develop`, task branches, or `experiment/*` as appropriate. Do not force-push, rewrite others' history, delete branches, publish releases, change repository visibility, or silently mix someone else's unfinished edits. Checkpoints with known failures belong on working branches with an honest failure record. Automatic checkpointing is not automatic acceptance into `main`.

Project instructions cannot override platform restrictions or authenticate a service. If blocked, retain the work, report the precise blocker, and never claim a commit or push succeeded without checking it.
