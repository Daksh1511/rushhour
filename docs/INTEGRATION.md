# RushHour engine integration contract

The public interface in `src/contract/rushhour-contract.ts` is extracted from both supplied build documents. Their interface blocks were compared and matched. Its SHA-256 is stored beside it. Keep the file exact; do not normalize whitespace while claiming an identical hash.

## Prototype boundary

The temporary adapter implements the interface using one scenario and authored transitions. It supports catalog lookup, create, forecast, planning, plan submission, advance, available adjustments, decision resolution, review continuation, result, summary, restart and serialization. Unsupported but syntactically valid inputs return a defined error rather than silently selecting another option.

The UI takes options from the adapter catalog. In this version it exposes one challenge/situation and only supported presets. `MonthlyPlan` remains the public input type. A typed presentation mapping identifies the allowed authored presets; detailed numerical consequences remain inside the adapter/content layer.

## Contract checks versus simulation checks

Share tests for shapes, phases, purity, error handling, stable replay, restart and save round trips. The old brain test list includes production content completeness and balance expectations that deliberately do not apply to the one-scenario scripted prototype. Keep those in a separate real-engine suite. Do not make the prototype fabricate fifteen scenarios to satisfy the wrong test category.

## Teammate handoff

Request the engine package/version, exported interface hash, supported catalog, pure interface tests, fixture saves, save migration policy and documented event identifiers. Import it through `src/engine/index.ts` after its own tests pass. Map unknown event IDs to a generic speaker/gesture so new content does not crash the scene.

A matching TypeScript interface is necessary but not sufficient. Test phase behavior, catalog meanings, numeric units, error semantics, scene slot mapping, save versions and deterministic replay. The prototype's private state cannot be assumed compatible with the production engine's private state.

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
