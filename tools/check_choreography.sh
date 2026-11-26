#!/bin/sh
set -eu
project_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
check_dir=$(mktemp -d "${TMPDIR:-/tmp}/rushhour-choreography.XXXXXX")
trap 'rm -rf "$check_dir"' EXIT HUP INT TERM
xcrun swiftc -module-cache-path "$check_dir/cache" "$project_root/ios/RushHour/ServiceChoreography.swift" \
 "$project_root/tools/tests/ChoreographyChecks.swift" -o "$check_dir/checks"
"$check_dir/checks"
