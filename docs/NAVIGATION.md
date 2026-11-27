# Four-month native campaign navigation

T07 connects the T05 adapter and T06 story to SwiftUI. Welcome → monthly introduction → forecast → planning → service → decision → feedback → review repeats October–January, then shows the actual authored SeasonResult. Cash, profit, reviews and score come from the adapter and are explicitly marked prototype values. There is no production simulation. T09 now persists the campaign and presentation checkpoint locally; see [local saves](LOCAL_SAVES.md).

## Commands and Back

`AppModel` receives an injected `RushHourEngine` selected by `AppServices.makeEngine()`. It owns the current CampaignState and temporary UI selections. Only the expected route can issue its next command; repeating a tap after a transition is a no-op. Views never compute financial outcomes. Two supported plan cards map through `ScriptedEngine.plan(for:)`; the pending card supplies enabled choices. Continue stays disabled until a valid choice exists.

Before a confirmed reply, native Back restores the engine checkpoint for the destination route. Returning from service to planning therefore restores planning phase and preserves the selected plan. Changing that plan clears the temporary reply. Returning from decision to service removes the uncommitted pending decision; reopening produces the same authored event. The engine’s opaque private state travels in the complete value snapshot.

**Confirm reply** commits exactly one decision and resets the navigation path to feedback. Feedback, review and results hide Back: returning to an earlier decision after committing is intentionally unavailable. Review advances the engine exactly once. Next month clears selections/checkpoints and opens that month’s introduction; January review opens the final result. No timer, animation or view appearance advances a month.

Returning to the welcome screen retains the current session. **Continue season** resumes the most recent campaign route without issuing an engine command. **Start a new season** on results explicitly starts a fresh campaign. Progress now survives app termination. T09 stores the current navigation path, resume route, Back checkpoints and selections together. Completed seasons remain in History when starting another; Settings retains the saved movement preference, guest status, credits and Debug design preview.

## Screen content

Introductions and plan cards use SeasonStory; forecasts, pending decisions, immediate replies, explanations and results use adapter values. The previous preview provider remains only the initial availability/loading/error gate and Debug fixtures, not the source of campaign outcomes. T12 will need a coordinated presentation mapper if a replacement engine supplies different situations or story metadata.

T08 service displays seat-aware decorative choreography and pauses offscreen. Decision/feedback use Sam’s close-up and optional typed text. T09 resumes the logical screen and selections; decorative time and the text reveal restart. No new model, texture, sound, icon, font or external library was introduced. T07 also fixes ARView replacement: a dismantled older surface must not clear the current surface, and new loading waits for cancelled prior loading to finish. This prevents an observed Ready-but-blank service viewport.

Command failures show an alert with the adapter’s message and a return-home action. Initial loading/empty/retry and scene-loader retry remain reachable independently of game commands. Debug fixtures are `--fixture fail-once`, `--fixture empty`, `--fixture loading`, `--scene-failure` and the separate `--design-preview`. Release ignores debug fixtures.

## Verification

`sh tools/check_campaign.sh` compiles the actual app model with its dependencies and verifies four-month progression, disabled/unknown actions, Back restoration, duplicate commands, home/resume, fresh-season reset and content recovery. `sh tools/check_engine.sh` remains the exhaustive content/engine suite. Command-U runs UI tests: full four-month playthrough, early Back/selection retention, new-season reset, accessibility XXXL through November, loading/empty/retry and scene recovery. [T07 evidence](evidence/T07/validation.json) records actual device runs and screenshots.

Physical-device profiling, full VoiceOver audit, first-render polish and teammate integration remain separate gates. T09 save/recovery evidence is linked from the local-save guide. Earlier T03 evidence is historical.
