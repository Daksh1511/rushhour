---
name: rushhour-checkpoint
description: Record and commit an authorized RushHour work checkpoint after a chat or daily check, including per-file reasons and actual test results. Use only within this project and its existing commit authorization.
---

Read `AGENTS.md` and `docs/GIT_WORKFLOW.md`. Inspect the active branch, status, diff and upstream. A clean tree with no unpushed commits needs no change. Do not commit another worker's in-progress edits.

Run the checks relevant to the actual change. Add a JSON record under `docs/changes/` using `docs/changes/README.md`, covering every changed path, including itself. Update short status if the state changed. Stage explicit paths and run `python3 tools/check_project.py --staged` and `python3 tools/sync_skills.py --check`.

Commit with a plain logical message and no AI attribution; this routine action is already authorized. Push to the configured private remote and verify matching hashes. Do not force, auto-merge into main or create an empty commit. If a platform permission or login blocks the action, keep the work and report the exact uncompleted step. Never report a successful test, commit or push from intention alone.
