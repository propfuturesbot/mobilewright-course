# 28.2 notes for the recording lane

- Type: demo. Opener (about 70 s) + IDE segment `28-02-code`, file `pr.yml` (yaml): lines 1-26 of
  `.github/workflows/pr.yml`, with the first comment wrapped to 68 characters (same YAML otherwise).
- Runs, both `platforms: []`. Terminals are REAL output from 2026-12-09:
  - `check`: `npm run check --silent` in the repo (lesson count: use the real number on the day).
  - `untagged`: section 19's `sandbox.sh` (course/lessons/19-02-.../sandbox.sh) copies the repo to a temp folder, adds
    `untagged.spec.ts.txt` (27.3's test with the tag line removed, import path for tests/cart) as
    `tests/cart/untagged.spec.ts`, and runs `npm run check --silent` there. Real result: exit 1,
    `tests/cart/untagged.spec.ts:4  [T8] Every test needs a tag: @smoke or @regression.`, "1 rule violation(s) in 30 files".
    The real src/ and tests/ are never touched.
- Setup action facts: `.github/actions/setup/action.yml` (Node 22 with npm cache, Java 17 temurin, `npm ci`).

## TODO(verify)

- MANUAL still `28-02/github-rules-failed.png`: a pull request on GitHub with the untagged test, rules red, smoke jobs
  not started. BLOCKER: the repo has never run on GitHub (docs/CI.md). Push to a test repository first, or drop the
  `github` step.

## Recorded 2026-12-10

- check + untagged recorded (29 files; T8 on the untagged copy). Still = PR #2 (add-clear-cart-test, T8 on clear-cart.spec.ts; rules failed after 11 s, smoke jobs skipped); author name blurred.
