# RushHour portrait composition

T02 establishes the native visual system and three interactive composition states. It is a design preview, not the campaign engine or saved season. The bundled Kenney files are unchanged from T01. The hard-hat worker remains a test character until T04 selects final staff/customer art.

## Screen composition

| State | Layout and purpose | Action |
| --- | --- | --- |
| Welcome | Brand, short introduction, living restaurant, season teaser | Step inside opens the service preview |
| Service | October heading, same room, team context card | Hear Sam's request opens the decision |
| Decision | Paused restaurant, speaker identity, short request and two full-width replies | Either reply returns distinct sample dialogue; nothing is saved or scored |

The Preview button opens design/animation controls in a sheet. Player-facing screens contain no FPS, model count or loader implementation details. The sheet retains Idle/Walk/Sit, one/six actors, pause/resume and scene reload for the existing experiment.

## Tokens and geometry

`RushHourTheme.swift` is the code source of truth. [tokens.json](tokens.json) exports colors, spacing, scene scale, camera and room zones. The cream/espresso/tomato family is retained. Tomato is darker than the original plan's accent so white button labels have stronger contrast. Rounded system headings and system body text scale with Dynamic Type. The original letter R is drawn with system typography; no SF Symbol is used as a brand logo.

The room has a checker floor, green wall trim, a left-side entrance and window, two dining tables, a back pickup counter, striped awning, plant and menu board. New decorations are original RealityKit box geometry, recorded in the asset register; no outside art or generated bitmap was introduced. Imported model bounds are centered on X/Z and grounded on Y before placement, correcting the original off-center table anchors.

The camera is fixed at `[4.8, 6.2, 8.4]`, looking at `[0, 0.3, 0]`, with a 35-degree field of view. A full 3D room handles foreground depth. The front aisle reserves room for queue/entry movement. Current walk paths are still preview paths; they are not seat-aware or collision-free service choreography.

## Safe areas and large text

Use the device's actual safe-area insets, never a hard-coded notch. Content starts 12pt below the safe top, with 22pt side gutters and 22pt between sections. Welcome/service use a bottom safe-area action bar with 12pt vertical padding. Content scrolls above the bar; the bar does not cover the 3D scene or decision choices. The decision screen places choices inside the scrolling card, with no fixed overlay.

Scene height is `min(contentWidth / 1.12, 380)` points, limited to 260pt at accessibility text sizes. Content width caps at 520pt. Native controls have at least 44pt targets; primary actions have a 52pt minimum and grow for text. At accessibility sizes the brand and Preview control stack vertically, avoiding squeezed words or a clipped letter mark. Text uses natural multiline height rather than truncation. Long decision content requires scrolling at large sizes.

## Validation and scope

XCUITest checks the welcome → service → decision path, both sample replies, and reachable actions at the largest supported Dynamic Type category. Tests wait for bundled models to load before capturing screens. They attach screenshots and frame measurements; visual review remains necessary because tappable controls alone do not prove clean typography.

Evidence and the final tested device list live under `docs/evidence/T02/`. The first screenshot review caught a cramped largest-text masthead despite passing interaction tests; the layout was corrected before final acceptance. Read the validation record for actual outcomes. These checks do not establish VoiceOver quality, physical-device performance, game determinism or save behavior.

Next: T03 screen/navigation shell using these components. Keep full four-month rules, persistence and teammate engine integration in their planned tasks.
