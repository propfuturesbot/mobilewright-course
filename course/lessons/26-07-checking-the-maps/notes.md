# 26.7 notes for the recording lane

- Type: demo. Opener (about 70 s) + IDE segment `26-07-code`, file `CHECKS.md` (markdown), no phones. No agent:
  the learner checks by hand.
- Runs (all `platforms: []`, read-only greps in the repo root). The spec's terminals are the REAL output of
  2026-12-09:
  - `env`: `grep -rl "process.env" src tests` -> src/config/targets.ts, src/config/env.ts (order may differ; fine).
  - `smoke`: `grep -rc "@smoke" tests` -> 1 in six files, 0 in first-launch and help-webview.
  - `openurl`: `grep -rn "openUrl" src tests` -> only src/utils/navigator.ts (lines 6 and 21).
- The doc sentences checked: docs/ARCHITECTURE.md line 152 ("`env.ts` is the only file that reads `process.env`") and
  line 296 ("`auth.startSignedIn()` opens `links.signedIn` ... with `device.openUrl`"). Both are out of date as of
  2026-12-09. If a later commit fixes the doc, this lecture must change.

## TODO(verify)

- If the agent's COVERAGE.md (26.5) ends up with a different smoke count, claim 2 still checks the repo, not the map:
  keep the narration about the repo's numbers and drop "That matches the map exactly" if it does not.
