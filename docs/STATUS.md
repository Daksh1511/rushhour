# RushHour current status

Updated November 28, 2026, America/Chicago.

The owner expanded scope: 15 original situations are selectable, all currently sharing the same scripted season and outcomes. Settings offers restart from an earlier month, retaining earlier choices and preserving completed History. Guest/local saves remain on this device. Supabase Apple, Google and email OTP flows are implemented but **not configured or live-tested**; guest is available. A Supabase project and provider setup are required. See [account setup](ACCOUNT_SETUP.md) and [expanded scope](EXPANDED_SCOPE.md).

Scripted engine and persistence tests pass, including situation replay, restart and relaunch. The iPhone simulator checks cover guest entry, situation selection/restart, bundled notices, large text, service/feedback 3D and motion-off. The owner asked to defer the intermittent simulator blank first frame; the physical cause and real-iPhone behavior are not verified. Full VoiceOver, true offline mode, iOS 18, account-provider tests/deletion and physical-iPhone performance/storage remain open, so T10 is not yet complete. The [demo](DEMO_VIDEO.md) is the older T07 recording.

Working branch: `feature/T09A-accounts-situations`. Open `ios/RushHour.xcodeproj`, select RushHour and an iPhone simulator, and Run. Xcode resolves pinned Swift packages on first build; guest play requires no Supabase project. Continue by creating/configuring Supabase and provider credentials without committing secrets, then test actual sign-in and remaining T10 gates.
