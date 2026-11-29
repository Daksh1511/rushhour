# Local progress, resume and season history

T09 saves the campaign, current navigation checkpoint, pending plan/reply selections, movement preference and completed-season history on this iPhone. Reopening restores the saved screen; if you returned home before closing, Continue season opens the last campaign screen. The 3D decorative clock and partially revealed dialogue restart; they never determine outcomes.

## Files and versions

`AppServices.makeSaveStore()` selects `Application Support/RushHour/scripted-v1` in the app’s private container. There are no accounts, cloud calls or external packages. `current.json` contains one `rushhour-local` schema-1 archive, with `SeasonStory.version`, an optional current session and completed seasons. Each campaign/checkpoint uses the engine’s own `serialize` output, preserving its opaque private JSON and engine/contract versions. The loader validates the outer header, engine data, route/phase compatibility, Back checkpoints, selections and archived results before permitting writes. Files over 16 MiB are rejected without truncation.

Session UUIDs identify history entries independently from deterministic engine campaign IDs. Starting a second season with identical answers therefore keeps two entries with the same authored results. History is archived as soon as January’s review completes and remains in the same atomic document as current progress. Starting another season cannot erase it. History details are read-only and show the saved ending, figures and choices.

## Writes, interruption and acknowledgements

`LocalSaveStore` is an actor with synchronous file operations inside each actor call, so writes cannot interleave. The app allows one pending save and temporarily disables actions while it completes. Every accepted transition/selection, Back/home checkpoint and movement-preference change schedules a save. A failed write blocks further campaign actions and retains the exact pending snapshot for Retry; it does not issue the engine command again. Backgrounding gives an in-flight writer a bounded iOS background task.

The writer first rotates the previous validated primary into `backup.json`. It writes the new bytes to a unique same-directory temporary file, synchronizes the file handle, reads the bytes back, then uses Foundation `replaceItemAt` (or `moveItem` for the first save). It verifies installed bytes before acknowledging success. A process interrupted before replacement can resume the previous checkpoint; one interrupted after replacement resumes the new checkpoint. Leftover temporary files are ignored. A completed in-memory screen is not a successful disk acknowledgement while the saving overlay is present. Physical power-loss durability is not claimed.

The store checks that the primary still matches the validated bytes before each commit. A second writer or outside modification is rejected instead of overwritten. The engine is never passed across the actor boundary; only encoded data reaches the file store.

## Recovery and file preservation

Storage unavailable, invalid data and unsupported versions are distinct states. No corrupt/future file is silently reset to a new game.

- Invalid primary with a valid backup: **Use previous save** explicitly restores it. The original primary bytes are kept in a uniquely named `recovered-original-*.json` first. The UI explains that the backup may be one step behind.
- Invalid backup with a valid primary: the backup is moved intact to `recovered-backup-*.json` before normal saving can rotate over its path. The current season remains usable.
- Unsupported primary or backup: preserve both canonical files and block saving; do not downgrade to an older backup.
- Unavailable storage or failed write: **Try again** retries loading or the already accepted snapshot, as appropriate.
- **Play without saving** is an explicit fallback. It leaves stored files untouched and warns that this session will be lost on close. Saving can be retried by reopening the app.

There is no delete-history or erase-save action in this milestone. No deletion confirmation is needed for ordinary saving or starting a new season, since completed history remains. Any future destructive user-facing deletion must require confirmation.

## Tests and integration

`sh tools/check_persistence.sh` compiles the actual model, archive and file store. It exercises two complete identical-answer seasons with restoration at every transition/selection, saved Back/home state, single-application of confirmed choices, corrupt/unsupported primary and backup files, failed-write retry, unavailable storage and stale-writer protection. Three child processes terminate at temporary-write/before-replace/after-replace boundaries; subsequent loads check complete old/new JSON and backup retention.

`PersistenceTests` uses unique DEBUG-only `--save-profile` directories under `RushHourTestRuns`, isolated from the player’s files. It terminates/relaunches the app throughout October, finishes a season, starts another, opens history/details, backgrounds/resumes, tests recovery and retains movement preferences. Invalid-file fixtures only seed explicitly named test profiles. Legacy navigation tests and demo recordings use `--memory-only`. Release builds ignore all these fixture arguments.

See [T09 validation](evidence/T09/validation.json) for actual runs, screenshots and limitations. The teammate engine must use a new compatible namespace or an explicit migration; changing the engine factory alone must not reinterpret existing scripted saves. The frozen TypeScript contract is unchanged. Physical-device storage pressure, power loss and minimum-OS coverage remain separate gates.

## Earlier-month restart and account boundaries

The owner may restart a previous month after explicit confirmation. The scripted adapter rebuilds earlier committed months, discards the selected and later choices, and saves the resulting current session. Rewinding a completed season retains its archived entry and creates a distinct session. Accounts do not upload, partition or sync local files; signing in or out leaves guest progress on this iPhone. See [expanded scope](EXPANDED_SCOPE.md).
