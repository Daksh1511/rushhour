#!/bin/sh
# Compile the same Foundation-only sources used by the iOS app. No packages or network.
set -eu
project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
check_dir=$(mktemp -d "${TMPDIR:-/tmp}/rushhour-engine.XXXXXX")
trap 'rm -rf "$check_dir"' EXIT HUP INT TERM
xcrun swiftc -module-cache-path "$check_dir/cache" \
  "$project_root/ios/RushHour/EngineTypes.swift" \
  "$project_root/ios/RushHour/SeasonStory.swift" \
  "$project_root/ios/RushHour/ScriptedEngine.swift" \
  "$project_root/tools/tests/StoryChecks.swift" \
  "$project_root/tools/tests/EngineChecks.swift" -o "$check_dir/checks"
"$check_dir/checks"
