# RushHour current status

Updated November 27, 2026, America/Chicago.

T10 is in progress on `feature/T10-simulator-qa`. The scene-error panel grows for large text, and focused simulator recovery and control-accessibility checks passed. The new immediate screenshot test exposed intermittent blank 3D frames after navigation; an attempted readiness fix did not resolve it and was removed. Welcome title and uppercase-label clipping were corrected and a focused text-clipping audit passed; broader contrast and VoiceOver checks remain open. See [simulator QA](SIMULATOR_QA.md).

The playable scripted October–January campaign, choreography and local saves from T09 remain. Physical-iPhone performance, full VoiceOver, ten-minute simulator soak, offline and minimum-OS checks remain open. The [demo](DEMO_VIDEO.md) is the earlier T07 recording.

Open `ios/RushHour.xcodeproj`, select RushHour and an iPhone simulator, and Run. No project initialization or packages are needed. Both failures were reproduced again; a six-second wait and a readiness-reset experiment did not resolve the blank frame. Next: investigate the live view lifecycle and remaining contrast findings, then rerun simulator and physical-device gates when available. No release is tagged.
