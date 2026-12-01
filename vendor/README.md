# Engine 1.0.3 strategic scenarios

The active engine is the owner-supplied `rushhour-engine-v1.0.3.zip` (@rushhour/engine 1.0.3; contract 1.0.0). Its 189 files matched the supplied `rushhour-engine 4` folder. Archive SHA-256: `1199e5ab1e5cf83393d3d6966e9f3b1b814f9ed40d3599c7da981f8aa7a5db0f`. No explicit license was found; confirm redistribution rights with the author. The supplied folder remains untouched.

Build the 1.0.3 IIFE with the esbuild command below. Its SHA-256 is `c725b00e41e06b0cf024b654923d271e952bcdf645b227677a6cae2d9e39b176`. Concatenate `tools/fixtures/teammate-engine-v102.js`, a newline, `var RushHourPreviousModule = RushHourModule;`, a newline, and the new IIFE. The resulting app bundle SHA-256 is `25efa10a50cebc63f070fe21975961bf35afe7b40bf4ecda587e8978664034e1`. The embedded older modules validate historical results; all current play uses 1.0.3. Existing sandbox saves retain their mode and new seasons use scenario mode.

# Engine 1.0.2 mission assessment

The active owner-supplied package is `rushhour-engine-v1.0.2.zip`, @rushhour/engine 1.0.2, contract 1.0.0. Its 168 files match the provided `rushhour-engine 3` folder. Archive SHA-256: `fadf0ff6cb58afcae80ef1f15425a432179d29b59c8452a3bb12321b44931e6c`. No explicit license was found; confirm public redistribution rights with the author. The original folder and archive are untouched.

The iOS bundle contains the exact earlier 1.0.1 bundle followed by `var RushHourLegacyModule = RushHourModule;` and the newly generated 1.0.2 bundle. The legacy module is used only to validate stored 1.0.0/1.0.1 season results; all current play and assessments use 1.0.2. The standalone 1.0.1 bundle is also kept as `tools/fixtures/teammate-engine-v101.js` for upgrade tests. The 1.0.1 scoring source was unchanged from 1.0.0.

Generate the 1.0.2 IIFE using the esbuild command below in the extracted 1.0.2 package. Its SHA-256 is `da58f587ad8fa0d12f8c43c5572d84c50702212313d1ba281b05694d95193cf3`. Concatenate the fixture, a newline, `var RushHourLegacyModule = RushHourModule;`, a newline, and the new IIFE. The resulting app bundle SHA-256 is `d83375d721a232adbdad1eb613976a0ce7bdfa638c9f49d132dca62b1b244acd`.

The app uses mission progress, mission implications for plans, and the season assessment, including criterion explanations and score breakdown. Choice details and previews open only via their info buttons.

## Previous engine 1.0.1

# Teammate engine provenance and upgrades

The previous app used the owner-supplied `rushhour-engine-v1.0.1.zip` (package @rushhour/engine 1.0.1) with an unchanged 1.0.0 contract. The archive was compared with 150 supplied folder files. Archive SHA-256: `f704e7beafa5b1bf569cb92207015a58998b2f482f0d06720246c5f154d2f098`. No explicit license was found in this package; confirm rights with the author before public redistribution. The original input folder and archive remain untouched.

The compiled `ios/RushHour/rushhour-engine.js` was generated with esbuild 0.25.12 using the same command below; its SHA-256 is `3ac88aedee6e8692a61b94b44f5b0484555140422c47d3dd16227b666f66ed5b`. The prior generated v1.0.0 bundle is retained as `tools/fixtures/teammate-engine-v1.js` solely for save-upgrade regression checks. The 1.0.1 engine accepts 1.0.0 saves; saved pending cards and already-generated reviews can retain their original text. New saves use 1.0.1 and should not be expected to open in the previous 1.0.0 engine. Do not discard or rewrite old saves as a workaround.

The iPhone UI uses scenario briefings, decision context, details, hints, read-only choice previews and actual decision receipts. The monthly plan preview is also connected. Other optional guidance APIs, including extended review guides, are not integrated yet.

## Previous package and build method

# Teammate engine provenance

The owner supplied `RushHour-Game-Brain-V1-Validated.zip`; this unmodified copy is archived as `rushhour-engine-v1.zip` for reproducibility. It contains 134 files and matches the supplied `rushhour-engine/` folder at the time of integration. Package: `@rushhour/engine` 1.0.0. No explicit license was found; ownership and public redistribution terms must be confirmed with its author before public distribution. This project is currently private. The frozen contract is unchanged.

SHA-256 of archive: `ae8c60b634a807eb6eb2c7f757fd09c3801749a8720e9641033d926768ae7e2c`.

The app bundle was generated from the archive’s `rushhour-engine/dist/src/index.js` using esbuild 0.25.12, a build-time tool only (not a runtime dependency):

```sh
cd rushhour-engine
npx --yes esbuild@0.25.12 dist/src/index.js --bundle --format=iife --global-name=RushHourModule --platform=neutral --target=es2020 --outfile=rushhour-engine.js
```

Generated bundle SHA-256: `3960747de3560fff62ce88359c1138f0b8c2a9d0b946446198040c526c6e7197`. The esbuild project is MIT licensed; its executable is not bundled in the app. Rebuilds may require network access. Check `sh tools/check_teammate_engine.sh` on a Mac with Xcode; the teammate's original Node tests can also be run from the extracted package using `node --test tests/*.mjs`.
