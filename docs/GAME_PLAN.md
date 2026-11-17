# RushHour first playable game plan

Build a small, convincing restaurant experience before expanding the simulation. The player watches a living 3D restaurant, makes understandable management choices, and sees a consistent result. This first version is a scripted game prototype with authored outcomes; the teammate's production engine comes later.

## Confirmed scope

The owner confirmed portrait iPhone only, one restaurant appearance, one scenario, guest play, local saves, no voice, and task-based progress without a deadline. Real 3D characters and animations replace the original documents' sprite-rendering proposal. Keep the warm cream, espresso and tomato palette as a reversible default because no replacement palette was requested.

Use the existing `sta_weekend` scenario, “Weekend chaos,” as the initial content choice. It makes queues, staff movement and mid-month decisions visible. The small restaurant and moderate volatility are fixed for this prototype; do not show empty menus for unavailable scenarios or imply the player can choose unsupported options.

## Player journey

1. Welcome with a restaurant view, Start season, and Continue when a save exists.
2. A brief introduction: restaurant name, the staffing problem, the four months, and how choices work. Skip the original six-question matching quiz while only one scenario exists.
3. October forecast, followed by a small monthly plan panel with a few meaningful authored choices.
4. Service scene: customers arrive, queue, sit, receive orders and leave. A small date label, cash, reviews and the current objective explain the action.
5. A character appears for a decision. Service pauses. Read the text and choose a response; no microphone, voice synthesis or lip-sync requirement.
6. Show the immediate consequence, resume service, then summarize the month with plain-language explanations.
7. Repeat for November, December and January. Earlier choices influence later authored scenes.
8. Show season results and a concise “try this next time” suggestion. Replay resets the scenario; history retains completed attempts.

```mermaid
flowchart LR
  Welcome --> Setup[One scenario introduction]
  Setup --> Forecast
  Forecast --> Plan
  Plan --> Service[Animated 3D service]
  Service --> Dialogue[Character decision]
  Dialogue --> Consequence
  Consequence --> Service
  Service --> Review[Monthly review]
  Review --> Forecast
  Review --> Results
  Results --> History
  Results --> Replay
  Replay --> Forecast
```

## Restaurant and camera

Use a locked, slightly elevated three-quarter camera in portrait. The player does not rotate it. Put the entrance at one side, a short queue near the front, two to four tables in the center, and a kitchen and pickup counter toward the back. Keep walking routes clear and avoid hiding faces behind furniture.

A static background image can supply walls, windows and decorative detail. Real 3D furniture in the foreground provides correct depth around characters. The backdrop and 3D scene must share camera angle, scale, lighting and floor alignment. If a baked backdrop causes visible layering errors, use the same Kenney furniture as a simple 3D room; retain the fixed-camera composition.

Start with two customer variants and one staff character from the supplied pack. Use existing idle, walk, sit, holding and yes/no clips. Walking paths translate the character root; the walk clip supplies body motion. Do not assume a ready-made talking, eating, apron or winter outfit asset exists. A gesture and readable dialogue card satisfy the initial conversation requirement.

## Portrait interface

The top area shows month/week, cash and a compact review indicator within the safe area. The middle is the restaurant scene. The bottom contains the current objective, latest consequence and one clear action. A bottom sheet contains planning or a decision, with the important scene elements still visible above it.

Keep the display quiet: cream `#FFF6E5`, espresso `#3B2A20`, tomato `#E8503A`, muted green `#5E8C61`, mustard `#E9B431`, system typography and generous touch targets. Use icons and labels together. Respect Dynamic Type, VoiceOver and Reduce Motion. No result may rely on animation or color alone.

## Authored season

| Month | Story purpose | Plan choice | Mid-month decision | Later connection |
| --- | --- | --- | --- | --- |
| October | Prepare for weekend queues | Cross-train or preserve cash | Staff member asks for pickup help | Pickup preparation flag persists |
| November | Handle growing bookings | Add weekend coverage or keep hours | Accept a group booking or protect regular service | Booking commitment and coverage carry forward |
| December | Manage the peak | Schedule extra coverage or control costs | Fulfil the booking with added help or limit walk-ins | Outcome reflects November commitment and prior preparation |
| January | Recover after the rush | Retain staff or reduce hours | Use remaining stock in an offer or protect margin | Final authored review reflects the complete choice history |

These are design defaults, not simulated restaurant advice. Write short concrete dialogue and clear choice consequences during T06. Keep money and score values in scenario content and the scripted adapter, never in screen components.

## Deterministic prototype

Use one content version and stable choice IDs. The state stores an ordered action history and a small set of story flags. Each decision has an explicit transition; all variants converge on the next scheduled story beat. This avoids writing a separate full story for every combination while preserving meaningful consequences.

Choose from small, named plan presets in the first version rather than pretending arbitrary sliders have authored results. The adapter maps those presets to the existing `MonthlyPlan` interface. For every valid choice sequence, replay must produce the same canonical state, metrics, decisions and result. Save timestamps are metadata and are excluded from game-result comparison. There is no runtime LLM and no random choice of outcomes.

Show the prototype honestly in development as “Scripted demo.” Presentation loops can vary their timing, but they cannot award money, progress the story, consume choices or alter the result.

## Pacing

Begin with a configurable target of 60–120 seconds per month including choices, then adjust through playtests. This is a prototype target, not a verified duration. Use intentional presentation beats and an explicit Continue option where appropriate. Remove the old contradiction between 600 milliseconds per day and a claimed 5–8 minute month. Do not bind campaign progress directly to the render frame rate.

## Completion gate

The first playable is complete when a new player can finish all four months, restart and reproduce an outcome, change an answer and see an appropriate different consequence, close and reopen without losing a committed choice, and use all controls in portrait on a real iPhone. The scene must contain actual animated 3D models. A browser-only demo or screenshots do not satisfy the iOS acceptance gate.

Login, cloud sync, voice, extra scenarios, extra restaurant skins, sound packs, production balancing and TestFlight release are separate tasks after this gate. Keep their integration boundaries without implementing them prematurely.
