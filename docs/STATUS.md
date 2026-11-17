# RushHour current status

Updated November 16, 2026, America/Chicago.

## Current milestone

T00 planning foundation is locally complete and being published. The owner confirmed the one-restaurant 3D portrait prototype. The private repository `Daksh1511/rushhour` exists. README was first published through the connected GitHub tool; local Git is now authenticated and continues from that same history. Check Git for the final commit and remote status rather than treating this pre-commit note as proof of a push.

There is no runnable iOS app yet. No iPhone performance, gameplay, save/resume or visual acceptance test has passed. The preserved contract matches the source documents. Six foundation guard tests passed; full source inventory and skill-copy consistency passed. See the current change record for additional evidence.

## Next task

T01: prove one animated Kenney character and furniture render correctly in a portrait iOS development build. Use GPT-6.1 Sol (high) or Claude Sonnet 5.5 if available. Work in `experiment/T01-native-3d`. Read T01, architecture and asset pipeline only; do not load all source documents.

## Defaults and later decisions

- Initial scenario: `sta_weekend`, Weekend chaos. Palette remains warm cream/red.
- Camera: fixed, elevated three-quarter view. Image backdrop is optional; foreground depth must work.
- Daily checkpoint: active at 9 PM America/Chicago; automation ID `rushhour-daily-git-checkpoint`. A daily run checks completed changes and pushes; it does not start features. The scheduler uses its app-selected model; a prompt recommendation does not force a cheaper model.
- Physical device, minimum supported iOS and signing/distribution route are not yet confirmed. Resolve when T01 reaches device installation, not by blocking the plan.
- Teammate production engine has not arrived. Keep its integration separate from the scripted prototype.
