# 33.4 notes for the recording lane

- Type: demo. Opener (~65 s) + IDE segment `33-04-code`, file `ship.sh` (bash). Record after 33.3.
- Recordings in order: `check` (real), `pr` (MANUAL, BLOCKER), `cloud` (MANUAL, BLOCKER), `allure` (both phones,
  ALLURE=1 run of the capstone test with `-g`, `--workers=2` written into the command because a `generate` follows it,
  then `allure generate`; needs Java + Allure CLI, see 31.2), `allure-report` (MANUAL still), `fail` (a copy of
  33.3's test with `toBeEnabled()` -> `toBeDisabled()` written to THIS folder and run on Android; expect fail),
  `agent` (AGENT triage, no phone, writes `diagnosis.md` here; no draft is committed), `diagnosis` (MANUAL still of
  that file), `cleanup` (removes the broken copy; delete by hand if the lane stops early).
- `ship.sh`'s `-g "save name stays off"` matches only the capstone test (title in settings-save.spec.ts).

## TODO(verify)

- BLOCKER `pr` and `cloud`: need the repo pushed to a GitHub test repository, the capstone test moved into
  `tests/settings/` there, and one cloud provider's secrets (section 30). If not possible, drop steps `pr` and `cloud`
  and say in `why_pr`/`t_cloud` that these run once the repo is on GitHub.
- `cloud.yml` runs `tests` only, so the capstone test runs there only from `tests/settings/` (the narration says
  "in your fork, where this test lives in tests slash settings").
- `check` terminal: real counts on the day.
- `diagnosis` narration predicts "test bug; app and SET-003 say enabled; flip the assertion back". Rewrite it from
  the real `diagnosis.md`.

## Recorded 2026-12-10

- `pr`: PR #3 on the course repo itself (all checks green; main's still, author blurred). Narration notes the
  merge button is green because branch protection is not on.
- `cloud`: BLOCKED for a real run: no cloud secrets in the repo (only the user can add them). Shown honestly with
  the real cloud.yml run 48601500857, where all three providers skip. Re-record once secrets exist.
- `allure`: the grep was wrong ("save name stays off"); the real test name is "save name waits for a new name".
  ship.sh line 13 fixed. 2 passed (19.9 s); allure-capstone.png from the generated report (iOS result opened).
- `fail` + `agent` (14 turns, 42 s, $0.36): diagnosis.md = test bug, high; flip back to toBeEnabled(); it notes
  the view tree was not in the report data. Shown as terminal text (no diagnosis.png).
