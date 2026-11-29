# Teammate engine provenance

The owner supplied `RushHour-Game-Brain-V1-Validated.zip`; this unmodified copy is archived as `rushhour-engine-v1.zip` for reproducibility. It contains 134 files and matches the supplied `rushhour-engine/` folder at the time of integration. Package: `@rushhour/engine` 1.0.0. No explicit license was found; ownership and public redistribution terms must be confirmed with its author before public distribution. This project is currently private. The frozen contract is unchanged.

SHA-256 of archive: `ae8c60b634a807eb6eb2c7f757fd09c3801749a8720e9641033d926768ae7e2c`.

The app bundle was generated from the archive’s `rushhour-engine/dist/src/index.js` using esbuild 0.25.12, a build-time tool only (not a runtime dependency):

```sh
cd rushhour-engine
npx --yes esbuild@0.25.12 dist/src/index.js --bundle --format=iife --global-name=RushHourModule --platform=neutral --target=es2020 --outfile=rushhour-engine.js
```

Generated bundle SHA-256: `3960747de3560fff62ce88359c1138f0b8c2a9d0b946446198040c526c6e7197`. The esbuild project is MIT licensed; its executable is not bundled in the app. Rebuilds may require network access. Check `sh tools/check_teammate_engine.sh` on a Mac with Xcode; the teammate's original Node tests can also be run from the extracted package using `node --test tests/*.mjs`.
