# 32.2 notes for the recording lane

- Type: demo. Opener (~65 s) + IDE segment `32-02-code`, file `evidence.sh` (bash), phone: Android only.
- Deliberate failure (`fail`): the run command writes a broken copy of
  `course/lessons/01-02-an-ai-agent-writes-the-next-test/cart.spec.ts` to this folder as `cart.spec.ts`
  (`item-size-small` -> `item-size-short`), runs it on Android, and deletes it again in the same command
  (`; s=$?; rm -f ...; exit $s`), so nothing broken is ever left in `course/lessons`. Start: sign-in screen.
  Actionable timeout locally is 5 s (`src/config/targets.ts`).
- Then `junit` and `context` print the files that run left in `test-results/`; `report` is MANUAL (show-report still).
  Record them in this order, right after `fail`, with no other run in between (each run wipes `test-results/`).
- Facts: `viewTree: 'on-failure'` attaches `view-tree-on-failure` JSON (`@mobilewright/test` fixtures.js 185-191,
  set in mobilewright.config.ts); `error-context.md` contains the error and the test source (seen in
  `mobilewright-report/data/*.md` from lesson 06-06).

## TODO(verify)

- Whether the view tree attachment is really saved: the 06-06 report's data folder had two PNGs and one .md, no JSON.
  If no `view-tree-on-failure` appears, check `viewTree` in the config (15.2's TODO), and change `why_viewtree`,
  `report` and the remember point.
- The exact junit failure text and the test-results folder name (`*-android`); the `context` glob assumes the folder
  name ends in `-android`.
- 01-02's `cart.spec.ts` will be replaced by the agent's real file after 1.2 is recorded. If it no longer contains
  `item-size-small`, the sed does nothing and the run passes: the lane will report UNEXPECTED. Then pick another ID.


## Recorded 2026-12-10

- Recorded: JUnit has <error type="LocatorError"> (not <failure>), message without the locator; test-results/<test>/ holds only error-context.md. The screenshot and view-tree-on-failure attachment are in the HTML report (view tree contains item-size-small/medium/large, no short). Report still: local paths in the stack trace shortened in the page before capture.
