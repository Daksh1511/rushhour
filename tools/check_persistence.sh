#!/bin/sh
set -eu
project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
check_dir=$(mktemp -d "${TMPDIR:-/tmp}/rushhour-persistence.XXXXXX")
trap 'rm -rf "$check_dir"' EXIT HUP INT TERM
xcrun swiftc -module-cache-path "$check_dir/cache" \
 "$project_root/ios/RushHour/EngineTypes.swift" "$project_root/ios/RushHour/SeasonStory.swift" \
 "$project_root/ios/RushHour/ScriptedEngine.swift" "$project_root/ios/RushHour/CampaignData.swift" \
 "$project_root/ios/RushHour/LocalSaveStore.swift" "$project_root/ios/RushHour/LocalArchive.swift" \
 "$project_root/ios/RushHour/AppModel.swift" "$project_root/tools/tests/PersistenceChecks.swift" -o "$check_dir/checks"
"$check_dir/checks"
