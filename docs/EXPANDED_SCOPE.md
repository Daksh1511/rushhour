# Current engine modes

The scripted mode below remains available. The teammate simulation can be selected in Settings and supplies its own scenario data and decisions. Saves and History are separate for each engine. The app stores validated month-start snapshots for simulation-mode month restart, and keeps completed seasons in that mode’s History. The engine uses a fixed setup seed for a given setup when none is supplied. The earlier scripted-only descriptions below describe the original mode.

# Expanded situations and month restart

The owner expanded the initial single-situation scope. The catalog now lists the original five challenge categories and 15 situation titles. They use the **same** authored staffing story, choices, restaurant and outcomes for now; the selection is stored in `ScenarioSetup` and clearly labelled as a shared prototype. It does not implement 15 simulations, first cards, balances or unique storylines. Same selected setup and ordered answers remain deterministic. The future teammate engine must supply scenario-specific behavior.

From a current campaign, open Settings and select a month before the current one. A confirmation explains that choices from that month onward are replaced. The scripted adapter reconstructs the selected month using the engine's existing public transitions and earlier recorded plan/choice history, retaining the earlier month reviews. It validates the original state first, rejects invalid/current/future months, and preserves unknown private extension fields. The result is saved as the new current session; restarting a completed run keeps its existing History entry and uses a new session identity for the new branch. A failed save follows the existing Retry / play-without-saving safeguards.

Month restart is an optional Swift `EarlierMonthRestarting` capability, not a change to the frozen TypeScript contract. The UI hides it for engines that do not implement the capability. The teammate must agree on month checkpoints/replay semantics and their private state before implementing the capability in a replacement adapter; do not attempt to replay opaque production state using the scripted adapter.

## Change situations from Settings

Settings now includes **Your situation → Change situation** before or during a season. Selecting a different situation during an active season asks for confirmation: confirming creates a new season from October and replaces the unfinished season; cancelling keeps the existing season. Completed seasons remain in History. Selecting the current situation dismisses the list without restarting. Before starting any season, the selection can be changed without a reset. All 15 labels still share the scripted story until the teammate engine has been integrated and verified.
