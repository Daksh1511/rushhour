#!/bin/sh
# Contract bridge smoke test on the Mac's JavaScriptCore; no network required.
set -eu
project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
check_dir=$(mktemp -d "${TMPDIR:-/tmp}/rushhour-jsbridge.XXXXXX")
trap 'rm -rf "$check_dir"' EXIT HUP INT TERM
xcrun swiftc -module-cache-path "$check_dir/cache" \
  "$project_root/ios/RushHour/EngineTypes.swift" \
  "$project_root/ios/RushHour/JavaScriptEngine.swift" \
  "$project_root/tools/tests/JavaScriptEngineChecks.swift" \
  -framework JavaScriptCore -o "$check_dir/checks"
"$check_dir/checks" "$project_root/ios/RushHour/rushhour-engine.js"

xcrun swiftc -module-cache-path "$check_dir/cache" \
  "$project_root/ios/RushHour/EngineTypes.swift" "$project_root/ios/RushHour/SeasonStory.swift" \
  "$project_root/ios/RushHour/ScriptedEngine.swift" "$project_root/ios/RushHour/CampaignData.swift" \
  "$project_root/ios/RushHour/LocalSaveStore.swift" "$project_root/ios/RushHour/LocalArchive.swift" \
  "$project_root/ios/RushHour/AppModel.swift" "$project_root/ios/RushHour/JavaScriptEngine.swift" \
  "$project_root/tools/tests/TeammateCampaignChecks.swift" -framework JavaScriptCore -o "$check_dir/model-checks"
"$check_dir/model-checks" "$project_root/ios/RushHour/rushhour-engine.js"

xcrun swiftc -module-cache-path "$check_dir/cache" \
  "$project_root/ios/RushHour/EngineTypes.swift" "$project_root/ios/RushHour/SeasonStory.swift" \
  "$project_root/ios/RushHour/ScriptedEngine.swift" "$project_root/ios/RushHour/CampaignData.swift" \
  "$project_root/ios/RushHour/LocalSaveStore.swift" "$project_root/ios/RushHour/LocalArchive.swift" \
  "$project_root/ios/RushHour/AppModel.swift" "$project_root/ios/RushHour/JavaScriptEngine.swift" \
  "$project_root/tools/tests/EngineUpgradeChecks.swift" -framework JavaScriptCore -o "$check_dir/upgrade-checks"
"$check_dir/upgrade-checks" "$project_root/tools/fixtures/teammate-engine-v1.js" "$project_root/ios/RushHour/rushhour-engine.js"
"$check_dir/upgrade-checks" "$project_root/tools/fixtures/teammate-engine-v101.js" "$project_root/ios/RushHour/rushhour-engine.js"
"$check_dir/upgrade-checks" "$project_root/tools/fixtures/teammate-engine-v102.js" "$project_root/ios/RushHour/rushhour-engine.js"

xcrun swiftc -module-cache-path "$check_dir/cache" \
  "$project_root/ios/RushHour/EngineTypes.swift" "$project_root/ios/RushHour/SeasonStory.swift" \
  "$project_root/ios/RushHour/ScriptedEngine.swift" "$project_root/ios/RushHour/CampaignData.swift" \
  "$project_root/ios/RushHour/LocalSaveStore.swift" "$project_root/ios/RushHour/LocalArchive.swift" \
  "$project_root/ios/RushHour/AppModel.swift" "$project_root/ios/RushHour/JavaScriptEngine.swift" \
  "$project_root/tools/tests/MonthlyPlanningChecks.swift" -framework JavaScriptCore -o "$check_dir/planning-checks"
"$check_dir/planning-checks" "$project_root/ios/RushHour/rushhour-engine.js"
