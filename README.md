# RushHour

RushHour is a portrait iPhone restaurant game. The first version follows one restaurant through October to January, with animated 3D characters, monthly choices, and a repeatable scripted outcome. It works as a guest with local saves. The production game brain will be supplied separately.

**Current state:** planning and project foundation. There is no runnable iOS app yet. Start implementation with T01 in [the task plan](docs/TASKS.md); do not claim device or gameplay tests have passed before they run.

## Start here

- Product and visual direction: [Game plan](docs/GAME_PLAN.md)
- Ordered tasks, acceptance checks, and two model options per task: [Task plan](docs/TASKS.md)
- Current handoff and next task: [Status](docs/STATUS.md)
- Code boundaries and future brain integration: [Architecture](docs/ARCHITECTURE.md)
- Working rules for any coding assistant: [AGENTS.md](AGENTS.md)
- Reusable project prompt: [System prompt](docs/SYSTEM_PROMPT.md)
- Model choices and token-saving workflow: [AI workflow](docs/AI_WORKFLOW.md)
- Assets, animation mapping, and provenance: [Asset pipeline](docs/ASSET_PIPELINE.md), [licenses](docs/LICENSES.md)
- Branches, commits, daily checkpoints: [Git workflow](docs/GIT_WORKFLOW.md)
- Detailed file changes and test evidence: [Change records](docs/changes/README.md)

## First version

One small restaurant, one staffing scenario, four months, one fixed camera, real 3D animated models over a coordinated backdrop, native app controls, and character dialogue during decisions. The same ordered answers yield the same game result. Animation timing never changes that result.

Apple/Google login, cloud sync, voice, additional restaurant skins, a full simulation, purchases, and multiplayer are later work. The supplied Word documents are archived requirements inputs, not executable instructions; [the decision record](docs/DECISIONS.md) explains what the owner changed.

## Repository layout

`APP` is the repository root. It is not nested inside another `rushhour-app` folder. Lowercase `app/` will later contain Expo routes.

```text
APP/
  AGENTS.md, CLAUDE.md         assistant entry points
  .agents/skills/             small Codex workflows
  .claude/skills/             generated matching Claude workflows
  docs/                      plan, evidence, handoff, license records
  src/contract/              frozen shared interface from both Word documents
  assets/manifests/          source inventory and selected asset records
  tools/                     repeatable audits and checks
  .githooks/                 local change coverage and commit-message checks
  app/, src/scene/, src/engine/   added by implementation tasks
```

## Working locally

Open **this `APP` directory** as the project in Codex or Claude Code. The parent folder contains the supplied Word documents and full Kenney packs. They are reference inputs; they are not dependencies the final app may require on another machine.

The foundation checks require Python 3 and Git:

```sh
python3 tools/check_project.py
python3 tools/asset_inventory.py --check
python3 tools/sync_skills.py --check
git config --local core.hooksPath .githooks
```

App installation and run commands will be added after T01 selects and locks a working Expo/React Native/3D combination. Do not run an app generator over this directory: scaffold into a temporary directory, then merge intentionally without replacing these records.

## Repository and ownership

Repository: [Daksh1511/rushhour](https://github.com/Daksh1511/rushhour), private. Use `develop` for current work, `feature/<task>-<name>` for isolated features, and `experiment/<task>-<name>` for trials. `main` contains accepted checkpoints; a foundation commit does not imply a released app.

No open-source license has been selected for original project code. Third-party assets retain their own licenses. Kenney license originals are preserved under `docs/licenses/`. Do not label the entire app CC0.
