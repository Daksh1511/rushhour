# T05 native scripted adapter

`EngineTypes.swift` defines Codable value types and `RushHourEngine`; `ScriptedEngine.swift` implements it with Foundation only. `AppServices.makeEngine()` is the single engine selection point. T07 now connects engine commands and results to the four-month screens. The existing `makeCampaignDataSource()` remains an availability/loading fixture gate. T09 persists engine-owned JSON inside a separately versioned local app archive; see [local saves](LOCAL_SAVES.md). The engine itself still performs no file I/O.

## T06 content update

The lifecycle and numeric tables below remain unchanged. `SeasonStory.swift` now supplies four distinct chapters, prior-choice callbacks, plan follow-through, immediate responses, review text and three endings. Read [story/handoff](SEASON_STORY.md). Content version is `little-table-season-1`; fixture-version saves fail explicitly as unsupported. T07 now displays this content through the connected campaign screens.

## Supported scope

The catalog contains one situation (`sta_weekend`), staffing capacity, service quality, staff constraint and steady volatility. Other setups return INVALID_SETUP. Skin is stored but never changes outcome rules. All three contract skin IDs are accepted; the app still presents one small restaurant. UInt32 seeds identify runs; absent seeds use a stable FNV-1a hash of setup text. Neither seed nor frame timing changes authored results. `new_version` therefore returns INVALID_SETUP and must stay hidden in the UI.

`ScriptedEngine.plan(for:)` explicitly maps `support_pickup` and `steady_floor` to MonthlyPlan. Both use standard purchasing, three staffing hours, zero price change, no promotion/budget/reserve and no backup supplier; only training differs. All other numerical combinations return INVALID_PLAN, including syntactically valid but unsupported plans. This limited mapping is deliberate until the real engine arrives.

Lifecycle: forecast → planning → running → awaiting_choice → running → month_review. Continue advances October to November, December and January; January finishes at complete. Each month has one binary plan and one binary Sam decision. Event IDs are `staffing.<month>.pickup`, with presentation template `staffing.pickup`. Decisions stop service until resolved; stale/unknown choices and duplicate resolution fail without modifying the input value. No adjustments are offered, so running adjustment calls return UNKNOWN_ADJUSTMENT.

`next_day` first stops on day 2 before the decision, then reaches it on the next call. `next_week` and `next_stop` stop at the decision immediately. Once resolved, the next advance reaches the review, or complete in January. These are three authored checkpoints in week 1, not a simulated 28-day month. Snapshots/observations are representative presentation data and never feed back into outcomes.

## Authored acceptance fixtures

These numerical values exercise adapter behavior. T06 adds coherent story consequences without changing this prototype table. They are not restaurant balance or financial predictions.

| Plan / decision | Monthly profit and cash delta | Review | Morale | Wait minutes |
| --- | ---: | ---: | ---: | ---: |
| Pickup / help | 120 | 4.4 | 80 | 4 |
| Pickup / keep stations | 80 | 3.8 | 65 | 8 |
| Floor / help | 100 | 4.1 | 75 | 6 |
| Floor / keep stations | 160 | 4.0 | 70 | 7 |

Starting cash is 5000. Monthly deltas accumulate; reviews/morale/wait use the selected authored row. Revenue is zero because there is no sales simulation; an event ledger entry explicitly explains the authored profit. At least two help decisions earn the prototype service-goal badge and fixture score 80, otherwise 65. T06 ending prose separately converges on all-help, all-stations or mixed responses. All component scores use the same fixture value, with equal weights. These are placeholders with a version, never UI-calculated metrics.

## Saves and replacement

Serialization returns sorted-key JSON with the reference SaveFile envelope. Engine version is `scripted-swift-1`; private `contentVersion` is now `little-table-season-1` (original T05: `adapter-fixtures-1`). Private plan IDs allow deserialization to replay every transition and reject inconsistent metrics, decisions, review history, IDs or phase. Unknown fields inside `internal` are retained as opaque JSON and carried through normal commands. Incompatible engine/content versions fail explicitly; no silent migration is attempted. Save history is retained as typed RunSummary values, not recalculated or mixed with the current campaign. T09 owns disk writes, timestamps, history storage, corruption recovery and interrupted-write handling; T05 does no I/O.

Retry resets the season and increments runNumber while preserving setup/seed. A new run clears prior private extension state; normal round trips preserve it. Caller-provided save timestamps are opaque strings; the engine never reads a clock.

## Swift mapping and limits

The frozen TypeScript file remains unchanged. Native Result uses Swift Result/EngineFailure; public ID unions use String with validation at command boundaries. `advance(until:)` carries AdvanceRequest.until directly. `serialize` throws encoding errors rather than assuming arbitrary private JSON is encodable; callers must handle that error. Int money values are whole dollars, and optional UInt32 seeds enforce the seed range. These mappings require an explicit tested JSON/JavaScript bridge for a TypeScript teammate package; binary or wire compatibility is not claimed.

Engine-generated states and validated restored states are the command inputs. Deserialization checks reachability by replay; the lighter command guards reject unsupported phases/plans/versions and extreme metric values. `getForecast` follows the non-result reference signature and expects a valid state. Arbitrary manually edited CampaignState values are not an alternate input API. JSON extensions use finite Double numbers, consistent with ordinary JavaScript JSON values.

## Verification

Run `sh tools/check_engine.sh` from a Mac with Xcode command-line tools. It compiles the same two native sources as the app, runs executable acceptance checks, and cleans temporary build/cache output. It uses no external packages. These checks are separate from Command-U UI tests.

Three golden paths assert fixed profit/cash/review/ending results: all pickup/help (480), all floor/stations (640), and alternating those month pairs (560). All 256 fixture paths terminate and round-trip at every phase. Checks cover cadence-independent outcomes, pending-choice resume, stale/unknown/duplicate choices, invalid setups/plans, restart, seed independence, corrupted/version-mismatched saves, canonical JSON, and opaque private extension/history retention. See [evidence](evidence/T05/validation.json).

Story prose/path consistency is recorded in T06; connected campaign UI belongs to T07, choreography to T08, local persistence to T09 and physical-device performance to T10. Passing adapter fixture paths does not close those tasks.
