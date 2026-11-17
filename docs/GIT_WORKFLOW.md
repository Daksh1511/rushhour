# RushHour Git and checkpoint workflow

The owner authorized routine commits after chats and daily checkpoints without repeated approval. Repository: private `Daksh1511/rushhour`. `APP` is the local repository root. Keep private visibility unless the owner explicitly changes it.

## Branches

| Branch | Purpose | Advancement |
| --- | --- | --- |
| `main` | Accepted foundation and tested milestones | Advance after reviewing the relevant task checks |
| `develop` | Current integrated work | Normal completed development checkpoints |
| `feature/Txx-name` | One focused implementation | Merge when its acceptance checks pass |
| `experiment/Txx-name` | A trial with uncertain outcome | Keep evidence, promote useful changes deliberately |

Start with `main` and `develop`; create experiments on demand rather than empty long-lived channels. T01 uses `experiment/T01-native-3d`. Do not use separate permanent branches named after AI vendors. Work belongs to the project and its task, not the assistant.

## End of a chat

1. Check branch, status and diff; preserve changes outside the current task.
2. Run relevant behavior checks and foundation validation.
3. Add one JSON change record listing every changed path, including documentation and the record itself. Exact contents and before/after diffs remain in Git.
4. Update `docs/STATUS.md` with the next action and unresolved checks.
5. Stage explicit intended paths, inspect the staged diff, run `python3 tools/check_project.py --staged`, and commit a logical description.
6. Push the current authorized working branch and verify the remote SHA matches. If authentication fails, keep the local commit and report it as unpushed.

No empty commits for read-only chats or unchanged days. Do not claim that a project instruction creates an automatic hook into every chat application; workers must follow this procedure, and the daily automation is a separate safeguard.

## Commit messages and identity

Examples: `Add portrait restaurant scene`, `Preserve unanswered decisions on resume`, `Record 3D loading experiment results`.

Do not add generated-by or committed-by AI text, vendor branding, or AI co-author trailers. The commit-message hook rejects known AI attribution. It does not remove human collaboration credit or required asset/library notices. Configure identity locally to the repository, using the owner's verified GitHub identity; do not change global identity settings.

Activate hooks in each clone with `git config --local core.hooksPath .githooks`. Hooks are a local guard, not server branch protection; do not claim GitHub branch rules exist unless configured and verified. Managed app restrictions may still require permission for a command even though the project already authorizes commits.

## Daily checkpoint

Default schedule: 9:00 PM America/Chicago, chosen because no hour was specified. The actual scheduler state is recorded in `docs/STATUS.md`; a written schedule alone is not an installed automation.

The daily run checks for completed, attributable changes and unpushed commits. It does not build new features, auto-merge into `main`, commit unknown concurrent edits, or hide failed tests. If another task is actively modifying the same files, defer that work. For a clean repository with nothing to push, stop without changes. Local scheduled work depends on the desktop app and machine being available; do not promise a run occurred when it did not.

## GitHub connection versus local Git

The connected GitHub tool can create remote files and commits, while terminal Git has separate authentication. Use one consistent history. Never create unrelated local and remote roots and then conceal the divergence. Authenticate local Git and fetch the remote before committing a local continuation. If connector publishing is used, fetch and reconcile before continuing locally.

Do not store passwords, API keys, personal access tokens or credentials in this repository or change records. Use the service's normal sign-in and credential manager.
