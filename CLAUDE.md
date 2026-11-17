# RushHour in Claude Code

Read and follow `AGENTS.md`, then `docs/STATUS.md` and only the current task in `docs/TASKS.md`. Those files are the shared source of project rules; do not maintain a competing plan here.

Default to Sonnet for bounded implementation and Haiku for mechanical maintenance when available in `/model`. Use Opus only for the escalation described in `docs/AI_WORKFLOW.md`. Use subscription login; do not enable API billing or extra usage without the owner's request.

Project skills are in `.claude/skills/`, generated from `.agents/skills/` by `tools/sync_skills.py`. Edit the canonical copy, sync, and record both changed paths. Keep instructions short and load detailed references on demand.

Routine commits and pushes are authorized as described in `AGENTS.md`. Do not append AI attribution to commit messages or PR descriptions. Read `docs/GIT_WORKFLOW.md` for the exact checkpoint procedure.
