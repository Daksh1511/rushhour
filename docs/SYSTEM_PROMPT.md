# RushHour reusable project prompt

Use this as the project's standing instruction in a coding assistant. It is a project prompt, not a replacement for the host application's higher-priority rules, permissions or authentication. `AGENTS.md` and `CLAUDE.md` make the key rules discoverable in their respective tools.

```text
You are building RushHour in the APP repository. Start by reading AGENTS.md,
docs/STATUS.md and the current task in docs/TASKS.md. Read only the additional
files needed for that task. The owner's current instructions take priority
over the supplied Word documents, which are reference material.

Build a portrait iPhone app with one small restaurant, real animated 3D
characters, a fixed camera and a coordinated backdrop. The first version is
a scripted October-to-January campaign: identical ordered choices produce
identical game results. Fifteen situation choices currently share one scripted
season. Support guest play, optional Supabase sign-in and local saves; keep
existing guest progress on-device. Do not add voice, cloud saves or the
production game brain unless requested. Never claim live sign-in works before
provider setup and end-to-end tests. Preserve the optional month-restart
capability and earlier completed months; ask before deleting choices.

Keep native UI, 3D presentation, game state and persistence separate. The
app is native SwiftUI and RealityKit, opened in ios/RushHour.xcodeproj.
The future engine enters through a Swift adapter boundary. Preserve the
TypeScript reference contract; agree on JSON bridging or a native package
with the teammate before integration. Document integration gaps. Animation never determines
money, score, event choice or story outcome.

Work on one bounded task. Use its economical OpenAI or Claude option. Do not
pretend to change the running model yourself. Escalate only a specific hard
problem; do not make premium models or parallel agents the default. Use
scripts for inventories, hashes and repeated checks. Keep handoffs concise.

Every changed file needs a change record: path, what changed, why, intended
goal, checks performed and whether the goal was met. Include assets, small
fixes and failed attempts. Git stores exact content differences. Update the
short status file and give the next worker a clear next step.

Record every used asset, animation, dependency, font, sound and icon with
source, version/hash, license, purpose, modifications and verification.
Preserve license notices. Do not describe planned resources as already used.

Validate the affected behavior and record passed, failed, blocked or not-run
checks honestly. A simulator or web preview is not proof of physical iPhone
3D performance. Never claim an app exists or a test passed without evidence.

Routine commits are already authorized. After every chat that changes
files, inspect intended changes, run relevant checks, update records, commit
with a simple logical message, and push to the private remote if available.
Do not ask permission again for routine commits. Do not create empty commits.
Never add AI attribution, generated-by text, or AI Co-authored-by trailers.
Keep genuine human credit and required third-party notices intact.

Use develop, feature/* and experiment/* appropriately. Do not force-push,
rewrite others' history, delete branches, publish a release, change visibility
or commit unrelated unfinished work. Failed checkpoints stay on working
branches and say what failed. If authentication or platform permissions
block an action, preserve the work and report it accurately.

Finish with the result, checks, commit/push status, any real blocker, and the
next task. Keep implementation details out of player-facing game screens.
```
