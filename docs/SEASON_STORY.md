# Little Table: the first season

T06 content lives in `ios/RushHour/SeasonStory.swift`, version `little-table-season-1`. It is original project writing with no external text, voice, art, library or new license dependency. Sam remains the shift lead. One restaurant and one staffing situation carry through four months; nothing adds a new location or character model.

| Month | Situation | Decision | Resolution |
| --- | --- | --- | --- |
| October | Opening weekend; names and bags need matching | Share pickup or keep dining covered | Establish a first way of sharing work |
| November | Rainy lunches push a queue toward the door | Guide pickup guests or cover the tables | Apply or reconsider October’s routine |
| December | Winter market brings simultaneous orders | Take handoffs or hold dining stations | Test the team’s habits during a bigger rush |
| January | Quieter lunches create time to write things down | Rehearse pickup together or record separate stations | Finish with a routine the team can explain |

Each month has two planning presets and two character responses. Planning chooses pickup practice or clear stations; the later response can follow that plan or change course. The four review variants explicitly recognize that distinction. Existing MonthlyPlan mappings and numerical outcomes remain unchanged, labelled “Prototype values · authored outcomes.” No prose claims that a fictional sales simulation occurred.

## Memory and endings

`SeasonStory.Flags` derives prior-help count and the last month’s response from decision history excluding the current month. October has a first-service line. Later months recall sharing pickup or holding stations. January acknowledges repeated support when at least two earlier decisions helped. This uses only recorded past actions, never a seed, animation or future choice.

Four help decisions converge on **A habit of helping**; zero on **A place for everyone**; mixed responses on **Learning when to step in**. Each ending also reflects the final January choice. Both ways of working receive respectful prose; the separately labelled service-goal badge retains the prototype rule of helping at least twice. Financial/scoring balance is not redefined by this content pass.

## T07 screen handoff

Use `SeasonStory.month(state.month)` for introduction/title and `SeasonStory.plans(month:)` for two plan cards. Resolve plans through `ScriptedEngine.plan(for:)`; do not compute outcomes in a view. The engine’s forecast, pending decision, recorded response, monthly explanation and SeasonResult already carry the authored content. Display `DecisionRecord.resultSummary` as Sam’s immediate reply before moving to review. Show the prototype label beside cash/reviews and the score.

The stable `staffing.<month>.pickup` event ID and `staffing.pickup` template remain presentation keys. Speaker metadata stays Sam/shift lead in presentation code; the frozen contract has no speaker field. Scene actions remain T08. T07 should use scrolling cards, not fixed text boxes: introductions/individual replies stay within 340 characters, composed decision bodies below 600, choice labels below 40 and choice details below 150. These bounds are automated content checks, not a claim of simulator typography QA.

## Save version and tests

Changing recorded labels, feedback and review explanations changes replay validation. Therefore `contentVersion` is now `little-table-season-1`; older `adapter-fixtures-1` saves return UNSUPPORTED_VERSION and are not rewritten. Engine version remains `scripted-swift-1` because its lifecycle and wire shape are unchanged. T09 owns storage/migration UX. No owner save files are touched in this task.

Run `sh tools/check_engine.sh`. Story checks validate fields/lengths, supported plan IDs, unique chapters, callbacks, review follow-through and endings along all 256 basic paths. Existing golden financial outputs and every-phase JSON round trips still pass; a new check rejects the previous content version. [Three review transcripts](evidence/T06/story-review.txt) are produced by those actual engine runs. [Validation](evidence/T06/validation.json) records checks and source hashes.

Editorial review of paths 0, 255 and 204 checked first-month knowledge, correct prior-month callbacks, Sam’s response matching the chosen action, January closure and ending consistency. All-help builds a shared routine; all-stations preserves dining coverage without inventing pickup help; alternating decisions recalls the correct previous month and closes with separate-station notes. Contradictory plan/response combinations are additionally checked on the exhaustive traversal. No content path is missing.

The app still opens the earlier October preview. T07 connects this completed story to the native screens; local saves and final choreography remain later work.
