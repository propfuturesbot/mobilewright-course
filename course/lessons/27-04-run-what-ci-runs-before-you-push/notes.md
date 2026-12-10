# 27.4 notes for the recording lane

- Type: demo. Opener (about 65 s) + IDE segment `27-04-code`, file `before-push.sh` (`bash`).
- Runs:
  - `check`: `npm run check --silent`, terminal only. Real output on 2026-12-09 is in the spec (the lesson count grows
    as other writers add lectures: use the real number on the day).
  - `smoke`: `npm run test:smoke`, both phones (12 tests, one worker: iOS then Android). Expect 11 passed, 1 skipped
    (tokyo store test is `test.fixme` on Android). It may run longer than the 170 s Android screenrecord limit in
    record.py: if the clip is cut, record per project (`-- --project=ios`, `-- --project=android`).
  - `review`: a REAL Claude Code session (`"cmd": "AGENT"`, `platforms: []`), `/review-test` on
    `course/lessons/27-03-.../clear-cart.spec.ts`. It writes `REVIEW.md` in this folder. The repo has no commits,
    so `git diff main...HEAD` (the skill's default) cannot work; the prompt names the file instead, and the narration
    says so.

## TODO(verify)

- `run_review` and `review_result` narrate EXPECTED findings: check passes, the test asserts the behaviour, and the
  scenario's Expected still names the title "Clear cart?". Adjust to what the agent really reported. If it reports a
  real must-fix, keep it in the video and tell the writer (27.3's test and 27.5's PR.md may need to change).
- Smoke terminal test names are placeholders.


## Recorded 2026-12-10

- Prompt changed: the test is already on main, so no diff (the repo now has git history). smoke re-recorded with `npx mobilewright test ./tests --grep @smoke` shown as `npm run test:smoke` (terminal_lines needs 'mobilewright test' in the cmd): 11 passed, 1 skipped, 1.0 m, both phones at once. Review AGENT (18 turns): must-fix = scenario title wording; real find: tools/check-framework.mjs does not scan course/lessons, so only the typecheck covered the lesson file. It also ran the test 3x on both phones itself.
