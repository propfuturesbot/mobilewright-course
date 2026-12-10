---
name: map-framework
description: Build maps of a test framework so a person can understand it quickly - layers, feature coverage, how one test flows through the code, dependencies, and a glossary. Use when someone is new to the framework or asks how it is organised.
---

# Map the framework

Write the maps to `docs/maps/`. Every statement in a map must come from a file you
read; name the file. If something is unclear, write "unclear" and say what you looked at.
A map that guesses is worse than no map.

Read first: `package.json`, `mobilewright.config.ts`, everything in `src/`, the names
and tags of every test in `tests/`, `.github/workflows/`, and `docs/`.

## Maps to produce

1. **`docs/maps/layers.md` - the layer map.** A Mermaid diagram of the folders and
   which may import which. Under it, one row per layer: folder, what it holds, an
   example file, the rules. Then check reality: list any import that goes the wrong way.

2. **`docs/maps/coverage.md` - the coverage map.** A table: feature × test file ×
   number of tests × tags × platforms. Then the gaps: scenarios in `docs/scenarios/`
   marked "not automated", screens with no test, features with no `@smoke` test.
   Get the test list from `npx mobilewright test tests --list`, not by guessing.

3. **`docs/maps/one-test.md` - one test, end to end.** Pick one test. Trace every call:
   the spec line, the fixture that built the object, the flow method, the screen method,
   the locator, the test ID, and the element in the app's source. A sequence diagram plus
   the file and line for each step.

4. **`docs/maps/dependencies.md` - what this needs to run.** Packages and versions,
   environment variables (from `src/config/env.ts`) and what each does, device targets
   (from `src/config/targets.ts`), CI workflows and what triggers each, secrets by name
   (never values).

5. **`docs/maps/glossary.md` - the words.** Every term a newcomer will meet (fixture,
   screen object, flow, project, target, shard, tag, deep link…) in one sentence each,
   with the file where it shows up.

6. **`docs/maps/README.md`** - links to the five maps, the date, the commit they were
   built from (`git rev-parse --short HEAD`), and "five things to know first".

## Finish

Tell the user what you produced, anything that surprised you (rule violations,
dead code, untested screens), and which file to read first.
