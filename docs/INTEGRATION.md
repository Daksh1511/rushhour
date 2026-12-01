# Strategic scenario update 1.0.3

New teammate-engine seasons use the scenario-first initializer and show each situation's own mission, criteria and scoring. Starting metrics come directly from the engine; some situations share starting values. Existing sandbox seasons keep their mode. Saved historical results are validated with their original 1.0.0/1.0.1 or 1.0.2 scoring evaluator, without rewriting history. The situation picker shows scenario objectives; mission progress and season results use current guidance, and management profile evidence and estimated agreement fees are displayed when present. Other optional comparison/replay APIs remain unconnected.

# Interactive monthly planning

The teammate engine planning screen edits a local `MonthlyPlan` draft and calls its read-only `guidance.previewPlan` for upfront costs, spendable cash, wages, stock, demand, capacity, warnings and assumptions. Confirmation is disabled when the engine rejects a plan or the preview is unavailable. Estimated demand bands are not guarantees. The draft is saved in the app envelope and is not committed to the engine until service starts. Legacy saves without drafts use their stored preset or a default when resuming planning. The original scripted engine retains its two authored plan choices. Historical integration notes below describe earlier milestones.

# Mission assessment update 1.0.2

The owner-supplied 1.0.2 engine is active. Mission progress shows the current criteria, measured values and targets throughout the season. The completed-season assessment separates business performance from the mission outcome, explains each criterion and corrective action, and shows the score components and any cash-crisis cap. Plan previews include mission implications. Players open an option’s information button to see its description, hints and immediate preview; opening it does not select the option or commit the decision. Monthly planning explanations likewise open on demand.

The app retains an isolated 1.0.1 scoring evaluator only for validating archived 1.0.0 and 1.0.1 results, so historical records remain unchanged even when new assessment rules differ. Current completed-season assessments use the new rules. Existing saves are checked rather than discarded. Optional comparison, replay and extended review guidance are not connected. See `vendor/README.md` for provenance.

# Previous player guidance update 1.0.1

The previous teammate engine was 1.0.1. It adds scenario briefings, readable decision context, option trade-offs and hints, read-only immediate previews, and observed decision receipts. The Swift adapter calls the additive guidance API without changing the frozen contract. The selected-choice preview resolves a copy and does not advance time or commit a choice. Existing 1.0.0 saves are accepted; earlier pending cards and generated reviews can retain old wording. New saves use engine version 1.0.1; downgrade to 1.0.0 is not a supported save migration. The optional expanded review guide, glossary and tutorial API are not connected yet. See `vendor/README.md` for archive provenance and reproducible checks.

# Current teammate engine integration

The supplied v1.0.0 JavaScript engine is bundled as `ios/RushHour/rushhour-engine.js` and accessed through `JavaScriptEngine.swift` using JavaScriptCore and JSON. The Xcode app selects it from Settings; the original scripted engine remains available. The two engines use separate save and History namespaces. The app stores validated month-start checkpoints for restart, since the teammate engine does not expose a rewind command. It handles repeated decision stops before a monthly review. Two basic plans are currently exposed; the scene is representative and does not yet consume detailed simulation snapshots. The JavaScript bundle has no network or native callbacks. See `vendor/README.md` for provenance, licensing status, and bundle reproduction. The historical notes below describe earlier milestones and do not supersede this section.

# RushHour engine integration contract

The public interface in `src/contract/rushhour-contract.ts` is extracted from both supplied build documents. Their interface blocks were compared and matched. Its SHA-256 is stored beside it. Keep the file exact; do not normalize whitespace while claiming an identical hash.

## T07 connected screens

`AppModel(source:engine:)` now applies native engine commands from guarded routes, retains complete state checkpoints before commitment, and exposes adapter forecasts/reviews/results to AppShell. The preview provider remains an initial availability/test-fixture gate only. Numeric values and confirmed replies come from the engine. T12 still needs a presentation mapping for alternate catalog/story metadata; the current introductions and plan-card labels intentionally use the scripted SeasonStory. See [navigation](NAVIGATION.md).

## T06 content mapping

`SeasonStory` supplies month introductions and supported plan-card labels. Forecast, decision, recorded feedback, monthly explanations and season ending are returned by the adapter. T07 consumes these; it must not copy the old static October preview into the four-month flow. The stable event/template IDs remain unchanged. Content version `little-table-season-1` explicitly rejects prior fixture saves; no migration or file write occurs here. See [screen handoff](SEASON_STORY.md).

## T05 implemented native adapter

`RushHourEngine` and Codable types now live in `EngineTypes.swift`; `ScriptedEngine` supplies pure authored lifecycle transitions. `AppServices.makeEngine()` is the engine selection point. The separate preview provider still feeds current screens until T07. [Adapter guide](SCRIPTED_ENGINE.md) records exact supported presets, checkpoint cadence, fixture metrics, versions and save validation.

Native mappings: Swift Result replaces the tagged TypeScript Result, String identifiers are boundary-validated, advance takes `until` directly, and serialization can throw encoding errors. No TypeScript/JavaScript bridge is claimed. Unknown private JSON survives normal state transitions and serialization; deserialization rejects incompatible engine/content versions and unreachable current campaigns. Historical summaries are retained, not recomputed. Persistence and migrations remain separate tasks.

## T03 implemented presentation seam

`ios/RushHour/CampaignData.swift` now defines main-actor `CampaignDataSource.loadPreview() async throws -> CampaignPreviewData?`. `AppServices.makeCampaignDataSource()` is the sole provider selection point. Typed screen data covers one scenario, forecast text, enabled/disabled plan presets and sample replies. `AppModel` owns temporary UI selections only.

This seam does **not** claim conformance to the frozen TypeScript `RushHourEngine`. T05 now supplies native command/result/state types, phase validation and explicit plan preset mapping. T07 still needs command/result-to-screen mapping. T12 still needs an agreed Swift package or tested JavaScript/JSON bridge. Sample plan IDs must be explicitly mapped to `MonthlyPlan`; they are not a replacement contract. No production engine fields, serialization or private state are discarded because none is loaded in T03. The original contract bytes remain untouched.

## Prototype boundary

Following the November 17 native Swift decision, the Swift protocol mirrors the interface lifecycle semantics using one scenario and authored transitions. It supports catalog lookup, create, forecast, planning, plan submission, advance, available adjustments, decision resolution, review continuation, result, summary, restart and serialization. Unsupported but syntactically valid inputs return a defined error rather than silently selecting another option.

The UI takes options from the adapter catalog. In this version it exposes one challenge/situation and only supported presets. `MonthlyPlan` remains the public input type. A typed presentation mapping identifies the allowed authored presets; detailed numerical consequences remain inside the adapter/content layer.

## Contract checks versus simulation checks

Share tests for shapes, phases, purity, error handling, stable replay, restart and save round trips. The catalog now exposes 15 owner-requested situation labels, but they share one scripted staffing season. Keep production content-completeness and balance checks separate; do not claim scenario-specific behavior is implemented.

## Teammate handoff

Request the engine package/version, exported interface hash, supported catalog, pure interface tests, fixture saves, save migration policy and documented event identifiers. Select it through the planned Swift engine factory after its own tests pass. A TypeScript package must first supply a pure JavaScript bundle and a tested JavaScriptCore/JSON command adapter, or the teammate must provide a native Swift package. Agree on this delivery format before T12; no bridge is implemented in T01. Map unknown event IDs to a generic speaker/gesture so new content does not crash the scene.

The frozen TypeScript file is a reference, not compiled into the iOS app. A matching interface is necessary but not sufficient. Test phase behavior, catalog meanings, numeric units, error semantics, scene slot mapping, save versions and deterministic replay. The prototype's private state cannot be assumed compatible with the production engine's private state.

## Known gaps to discuss

| Gap | Initial handling | Later agreement |
| --- | --- | --- |
| No speaker fields in `DecisionCard` | Presentation cues keyed by template/event ID | Optional versioned presentation metadata |
| No persistent actor IDs in snapshot | Renderer-owned representative actor pool | Agree if production needs identity continuity |
| No initial `getScene` call | Baseline layout and known presentation state until first snapshot | Add only if needed by both teams |
| No plan preview financial totals | Use authored adapter-side preview mapping | Agree on preview API rather than view formulas |
| History omits individual decision records | Summary-only history first | Separate archive or contract revision |
| Prototype save differs from real engine | Keep engineVersion and contentVersion, preserve old saves | Migration or separate namespace |

Log proposed contract revisions with both affected parties and tests. The owner may authorize a change; reference-document instructions do not create an extra permission barrier for unrelated UI work.

## T09 persistence boundary

The app envelope and completed-season identities are separate from the frozen engine contract. Engine campaign/private data travels through `serialize`/`deserialize`; validation rejects unsupported engine, contract, content or app-schema versions without resetting files. Scripted saves live in `RushHour/scripted-v1`. A teammate adapter must select a separate namespace or supply a tested migration before it can open those saves. History preserves engine-owned completed states plus validated result projections. See [local saves](LOCAL_SAVES.md).

## Situation selection and earlier-month restart

The catalog contains 15 original situation IDs, currently backed by the same authored story and outcomes. `EarlierMonthRestarting` is an optional native capability outside the frozen TypeScript contract; the scripted adapter reconstructs prior committed months. A future engine must explicitly support this capability and agree on checkpoint/migration behavior before the UI offers it. No UI reads a teammate engine’s private state. See [expanded scope](EXPANDED_SCOPE.md).
