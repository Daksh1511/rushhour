# Native navigation and presentation boundary

T03 is a navigable UI shell. It uses one sample October weekend. The results route previews a season-summary layout; reaching it is not a simulated four-month completion. No preview is saved or archived.

## Route behavior

| Route | Action and behavior |
| --- | --- |
| Welcome | Start preview clears prior in-memory selections, then opens the scenario |
| Scenario | Introduces `sta_weekend` and opens the October forecast |
| Forecast | Shows authored outlook/risks and opens planning |
| Planning | Two enabled sample presets; a third is unavailable with a reason. Continue is disabled until a valid selection |
| Service | Displays the selected focus and live 3D room, then opens Sam's request |
| Decision | Pauses decorative motion. Choose either reply; feedback comes from the data source. Review is disabled until selection |
| Review | Displays exactly the selected plan/reply. Native Back allows revisiting the decision |
| Results | Preview layout, with no fabricated score or season figures. Return clears the navigation stack |
| History | Empty state; preview sessions are never presented as saved runs |
| Settings | In-memory movement preference, guest/save status and Kenney credits; Debug-only link to T02 controls |

`NavigationStack` owns a typed `[AppRoute]` path. Native Back pops without restarting the preview. Selecting a different plan clears a stale reply. Returning home retains the current view model until Start preview explicitly begins another walkthrough. No route transition applies an engine command.

## Files

- `AppShell.swift`: routes and screen composition.
- `AppModel.swift`: load state, navigation and in-memory selections; rejects unavailable plan IDs and duplicate top-route pushes.
- `CampaignData.swift`: Sendable presentation models, main-actor `CampaignDataSource`, local sample provider and one `AppServices` factory.
- `ScreenComponents.swift`: scrollable screen layout, safe-area action bar, cards and lifecycle-aware restaurant component.
- `RushHourTheme.swift`: shared visual tokens; T03 room viewport is 280pt, reduced to 230pt at accessibility text sizes.
- `RestaurantScene.swift`: existing renderer, plus optional first-load failure injection used to exercise real error/retry handling.

The same scene may have separate paused controllers retained by navigation. Offscreen cards pause on disappearance; background and Reduce Motion pause movement too. This is not a measured memory/performance guarantee. T10 still owns sustained physical-device profiling.

## Recovery and development fixtures

Initial content load has loading, unavailable, empty and ready states. Retry uses the same data source; concurrent loads are guarded. History/Settings remain available without a scenario. Model-load failure shows a recovery card while navigation stays usable; retry goes through the actual scene loader.

Debug launch arguments provide reproducible checks: `--fixture fail-once`, `--fixture empty`, `--fixture loading` (holds loading until the view task is cancelled), `--scene-failure` (first load of each new room fails, retry succeeds), and `--design-preview` (T02 screen). Release builds ignore these launch arguments. No fixture requires network access.

The UI tests exercise route order, native Back, preserved/replaced selections, unavailable/disabled controls, fresh-preview reset, History, Settings, content recovery, empty/loading states, scene retry and accessibility XXXL. See `docs/evidence/T03/validation.json` for final outcomes, screenshots and source hashes. Full VoiceOver, physical-device performance, engine determinism and local-save recovery are separate gates.
