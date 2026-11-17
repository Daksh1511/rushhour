# RushHour file change records

Create one JSON record per coherent work session or checkpoint, named `YYYY-MM-DD-NNN.json`. Add another record for later edits rather than rewriting the explanation of a completed session. Corrections should explicitly identify the corrected record. Git keeps exact prior content, including earlier versions of these records.

Each record contains `id`, `date`, `task`, `goal`, `summary`, `checks`, `outcome`, `next_action` and `files`. Every file entry contains `path`, `change`, `why`, `goal`, `verification` and `result`. Results are `passed`, `failed`, `blocked` or `not_run`. Include this record's own path and generated files. For deletion, preserve the old path and explain why it was removed. For rename, list old and new paths.

Describe the actual content change, not merely “updated file.” Do not invent tests for purely editorial work; say the text, links or integrity checks were reviewed. A runtime outcome remains `not_run` until observed. Asset and dependency registers provide detailed provenance; link their IDs rather than copying binaries into the log.

Before commit run `python3 tools/check_project.py --staged`. It reads the staged versions of change records and checks that every staged path has an entry in a staged record. It also checks required fields and frozen contract integrity. This proves coverage, not that the prose or claimed tests are truthful; inspect those yourself.

The record is committed with the work. Find its commit with `git log -- docs/changes/<record>.json`; do not embed its own future commit hash, which would create a self-reference problem. Use `git show <commit> -- <path>` for exact before/after content. Never store passwords, tokens or raw private chat transcripts in logs.
