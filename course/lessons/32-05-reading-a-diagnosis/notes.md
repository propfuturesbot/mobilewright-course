# 32.5 notes for the recording lane

Two IDE segments: `32-05-code` (the three breaks, the failed run, the agent session) and `32-05b-code` (grading the
diagnosis, remember, outro). Android only.

- `make-failures.sh` writes three broken copies into this folder from lessons 01-02 (cart) and 01-01 (sign-in):
  1. `total.spec.ts`: expects `$3.50` instead of `$3.00`. Truth: test bug (docs/scenarios/ordering.md: Espresso $3.00).
  2. `quick.spec.ts`: `test.setTimeout(3_000)` added. Truth: test bug that looks like environment.
  3. `old-app.spec.ts`: `test.use({ bundleId: 'com.mwcourse.brewstop.old' })` (bundleId is a `@mobilewright/test`
     option, fixtures.js line 55). Truth: test bug that looks like environment ("app failed to launch").
- Recordings in order: `fail` (runs the script, then the folder on Android; expect fail), `agent-prompt` (MANUAL,
  nothing), `agent` (AGENT, `platforms: []`, Read/Grep/Glob/Write; **delete my draft `diagnosis.md` first**),
  `cleanup` (removes the three copies; if the lane stops early, delete them by hand).

## TODO(verify)

- Everything in `32-05b-code` after `open` is written against my PREDICTED `diagnosis.md`. After recording: replace
  the file with the agent's, re-time the type steps, fix the marks, and rewrite each `grade_*` step and `lesson` to
  say what it really got right, wrong or half right. Keep the honest framing: if it got all three right, say so and
  make `lesson` about reading the evidence anyway.
- What each failure really prints: the 3 s timeout may fire during device setup ("before the first step"), which the
  skill lists as an environment sign, so the agent may call failure 2 environment too. Good material; narrate it.
- The error text for a bundle ID that isn't installed (`device.launchApp`), and whether it fails fast or waits.
- 01-01 and 01-02 lesson files must still contain line 3 `test(... => {` and `'$3.00'` (01-02 may be replaced by the
  agent's real file; check the script's outputs before recording).


## Recorded 2026-12-10

- First take read notes.md and make-failures.sh (the answers); now hidden during the agent run (see 32-03). Clean take: all three test bugs, high, including the bundle-ID trap. 32-05b re-authored: 3/3 right, lesson = read the evidence, keep answers out of the agent's reach. One 79-char line in diagnosis.md re-wrapped (path on its own line).
