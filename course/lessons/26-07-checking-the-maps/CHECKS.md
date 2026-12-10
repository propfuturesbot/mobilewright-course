# Checking the maps: three claims

## 1. "env.ts is the only file that reads process.env"

Where: docs/ARCHITECTURE.md, Layer 1
Check: grep -rl "process.env" src tests
Result: two files, env.ts and targets.ts. Rule C1 is
about the folder, src/config. The sentence is too strict.

## 2. "Six @smoke tests, one per feature file"

Where: maps/COVERAGE.md (lecture 26.5)
Check: grep -rc "@smoke" tests
Result: one in six files, none in two. Confirmed. In the
stores file it's a ternary: only tokyo is @smoke.

## 3. "startSignedIn opens the link with device.openUrl"

Where: docs/ARCHITECTURE.md, "One test, layer by layer"
Check: grep -rn "openUrl" src tests
Result: only src/utils/navigator.ts calls it. The flows
call navigator.open. The doc is out of date.
