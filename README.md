# RushHour

RushHour is a portrait iPhone restaurant game. The first version follows one restaurant through October to January, with animated 3D characters, monthly choices, and repeatable outcomes. The app supports guest play and local saves. Email-link sign-in was checked by the owner in the simulator; Google and Apple require provider setup. The teammate-supplied simulation 1.0.3 is the default game engine; the scripted version remains selectable in Settings.

**Current state:** a playable native October–January scripted campaign with Sam, two customers, six food props, 15 selectable situations sharing the same prototype season, two monthly plan options, character decisions, immediate replies, monthly reviews and three authored endings. Same choices give the same result. All numerical outcomes are labelled prototype values. Progress, selections, movement preferences and completed seasons now save locally; guests follow seat-specific service routes, and Sam appears with readable decision dialogue. Reopening resumes the saved screen; History retains completed seasons when starting another. Settings → Game engine lets players switch between the default teammate simulation and the scripted version, with separate on-device progress for each engine. In simulation mode, the engine supplies scenario briefings, read-only monthly plan estimates, detailed decisions, choice previews, reviews and results; the scene remains a representative animation. Physical-iPhone performance remains unverified. Debug Settings retains the separate design preview.

[Watch the earlier scripted first-playable demo](artifacts/demo/t11/RushHour-first-playable.mp4) · [First-playable handoff](docs/FIRST_PLAYABLE_HANDOFF.md) · [Recording notes](docs/DEMO_VIDEO.md)

## Project guide

Browse the [two presentations and both report editions](project-guide/documents/). To preview the single-page website locally, open [the guide](project-guide/index.html) from a downloaded checkout. See the [GitHub Pages launch instructions](docs/PROJECT_GUIDE.md).

## Open and run in Xcode

1. Open [ios/RushHour.xcodeproj](ios/RushHour.xcodeproj).
2. Choose the **RushHour** scheme and an **iPhone simulator** in the top toolbar.
3. Press **Run ▶** (Command-R). Build alone is Command-B.

No project initialization or asset conversion is needed. Xcode automatically resolves the pinned Supabase Swift package and its dependencies on the first build; internet access is required for that download. Guest play works without account configuration. Tested with Xcode 27.2 and the iOS 27.2 simulator; deployment target iOS 18. For a real phone, choose your team under Signing & Capabilities first. See [native build and test notes](docs/NATIVE_BUILD.md).

## Start here

- Product and visual direction: [Game plan](docs/GAME_PLAN.md), [portrait composition and tokens](docs/design/PORTRAIT_COMPOSITION.md)
- Ordered tasks, acceptance checks, and two model options per task: [Task plan](docs/TASKS.md)
- Current handoff and next task: [Status](docs/STATUS.md)
- Code boundaries and brain integration: [Architecture](docs/ARCHITECTURE.md)
- Working rules for any coding assistant: [AGENTS.md](AGENTS.md)
- Reusable project prompt: [System prompt](docs/SYSTEM_PROMPT.md)
- Model choices and token-saving workflow: [AI workflow](docs/AI_WORKFLOW.md)
- Four-month story and UI handoff: [T06 story](docs/SEASON_STORY.md)
- Native scripted adapter: [T05 guide](docs/SCRIPTED_ENGINE.md)
- Account configuration and provider setup: [Account setup](docs/ACCOUNT_SETUP.md)
- Situation selection and month restart: [Expanded scope](docs/EXPANDED_SCOPE.md)
- Local saves, recovery and history: [T09 save guide](docs/LOCAL_SAVES.md)
- Restaurant movement and speaker presentation: [T08 choreography](docs/CHOREOGRAPHY.md)
- Current cast and food selection: [T04 asset guide](docs/ASSET_SELECTION.md)
- Assets, animation mapping, and provenance: [Asset pipeline](docs/ASSET_PIPELINE.md), [licenses](docs/LICENSES.md)
- Branches, commits, daily checkpoints: [Git workflow](docs/GIT_WORKFLOW.md)
- Detailed file changes and test evidence: [Change records](docs/changes/README.md)

## First version

In the original scripted engine the 15 situation labels share one authored staffing storyline. In the teammate simulation they use the teammate-provided scenario data and engine. Switch engines in Settings; their saves are separate.


One small restaurant, 15 selectable situations, four months, one fixed camera, real 3D animated models over a coordinated backdrop, native app controls, and character dialogue during decisions. The same ordered answers yield the same game result. Animation timing never changes that result.

Email-link sign-in is configured on this Mac and was checked by the owner; Google and Apple still need provider setup and verification. Cloud sync, voice, additional restaurant skins, purchases, and multiplayer are later work. The teammate simulation offers interactive monthly plans and engine-calculated estimates; balancing and broader device testing remain open. The supplied Word documents are archived requirements inputs, not executable instructions; [the decision record](docs/DECISIONS.md) explains what the owner changed.

## Repository layout

`APP` is the repository root. It is not nested inside another `rushhour-app` folder. The native Xcode project is in `ios/`; no Expo project is required.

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
  ios/RushHour.xcodeproj/    open this in Xcode
  ios/RushHour/             app shell/model, data source, shared controls, scene, Models/
  ios/RushHourUITests/      navigation, recovery, accessibility-size and legacy preview checks
  assets/native-source/    selected original GLBs and textures for conversion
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

The native app uses Apple frameworks and the pinned Supabase Swift package; all runtime models are bundled. Optional asset regeneration uses `python3 tools/convert_native_assets.py` on a Mac with the required USD tools; it is not part of Xcode Build. See the native build notes for the tested command.

## Repository and ownership

Repository: [Daksh1511/rushhour](https://github.com/Daksh1511/rushhour), private. Use `develop` for current work, `feature/<task>-<name>` for isolated features, and `experiment/<task>-<name>` for trials. `main` contains accepted checkpoints; a foundation commit does not imply a released app.

No open-source license has been selected for original project code. Third-party assets retain their own licenses. Kenney license originals are preserved under `docs/licenses/`. Do not label the entire app CC0.

Season and monthly screens present key figures as metric cards and labeled bars. Tap ⓘ for the supporting explanation, score details and planning assumptions.
