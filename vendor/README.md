# Teammate engine provenance and upgrades

The active app uses the owner-supplied `rushhour-engine-v1.0.1.zip` (package @rushhour/engine 1.0.1) with an unchanged 1.0.0 contract. The archive was compared with 150 supplied folder files. Archive SHA-256: `f704e7beafa5b1bf569cb92207015a58998b2f482f0d06720246c5f154d2f098`. No explicit license was found in this package; confirm rights with the author before public redistribution. The original input folder and archive remain untouched.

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
