#!/usr/bin/env bash
# Recording helper for section 19. Not shown in any video.
#
# Runs a command in a throwaway copy of the repo in which ONE file
# is replaced (or added), so a lecture can break a rule on purpose
# without touching the real src/ or tests/.
#
#   sandbox.sh <file> <path in the repo> <command...>
#
# Example (run from the repo root):
#   bash course/lessons/19-02-typecheck-as-the-first-guardrail/sandbox.sh \
#     course/lessons/19-04-reading-the-rules-one-by-one/practice.spec.ts.txt \
#     tests/auth/practice.spec.ts node tools/check-framework.mjs
set -u
file=$1
dest=$2
shift 2
root=$(pwd)
box=$(mktemp -d)
trap 'rm -rf "$box"' EXIT
rsync -a --exclude node_modules --exclude .git --exclude demo-app \
  --exclude apps --exclude course --exclude test-results \
  --exclude mobilewright-report --exclude allure-results ./ "$box/"
mkdir -p "$box/course/lessons"
ln -s "$root/node_modules" "$box/node_modules"
mkdir -p "$(dirname "$box/$dest")"
cp "$file" "$box/$dest"
cd "$box" && "$@"
