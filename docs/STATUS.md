# RushHour current status

Updated November 28, 2026, America/Chicago.

T10 is in progress on `feature/T10-simulator-qa`. The scene-error panel grows for large text, and focused simulator recovery and control-accessibility checks passed. The new immediate screenshot test exposed intermittent blank 3D frames after navigation; an attempted readiness fix did not resolve it and was removed. Welcome title and uppercase-label clipping were corrected and a focused text-clipping audit passed; broader contrast and VoiceOver checks remain open. See [simulator QA](SIMULATOR_QA.md).

The playable scripted October–January campaign, choreography and local saves from T09 remain. A ten-minute service session and Home-screen return passed on the iPhone 17e simulator; full scripted campaign, largest-text navigation, scene retry and saved movement preference passed on iPhone 18 Pro Max simulator. physical-iPhone performance, continuous animation/FPS, full VoiceOver, offline and minimum-OS checks remain open. The [demo](DEMO_VIDEO.md) is the earlier T07 recording.

Open `ios/RushHour.xcodeproj`, select RushHour and an iPhone simulator, and Run. No project initialization or packages are needed. Repeated captures show some scenes appear later, but a separate entry remained blank after ten seconds; the new eventual-render test fails. A six-second wait and a readiness-reset experiment also did not resolve it. Temporary offscreen-view cleanup, disabled rendering effects and GPU-completion readiness all failed immediate rendering; none was shipped. Next: investigate the live rendering/presentation lifecycle and remaining contrast findings, then rerun simulator and physical-device gates when available. No release is tagged.
