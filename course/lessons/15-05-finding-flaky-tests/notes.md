# 15.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment (`video/lectures/15-05-code/spec.json`), file `flaky.sh`
  (`"language": "bash"`). The test it runs is `test.spec.ts` in this folder = lesson 1.1's test, unchanged (it has no
  Save Password handling on purpose).
- **Set up the flakiness first (iPhone):** `MW_AUTOFILL=on npm run setup:ios-simulator` turns AutoFill Passwords ON
  (`tools/simulator-setup/autofill-off.setup.ts`). Record 15.5 and the first half of 15.6 with it on. Afterwards run
  `npm run setup:ios-simulator` to turn it OFF again, or every other lesson's sign-in breaks.
- Real history this lecture retells (docs/VERIFIED.md "iPhone: 'Save Password?' sheet"): with AutoFill on, the plain
  lesson file failed 2 of 3 runs. While the sheet is up the app is missing from the tree, so the menu-title assertion
  fails with "no matching element".
- Runs:
  - `repeat`: `npx mobilewright test course/lessons/15-05-finding-flaky-tests --repeat-each=20 --retries=0` (both
    projects, 40 runs). Film both phones; speed the footage up in the edit; keep at least one Save Password sheet
    visible at normal speed.
  - `retry`: `npx mobilewright test course/lessons/15-05-finding-flaky-tests --repeat-each=5 --retries=1`
    (terminal only).
- CI facts: `mobilewright.config.ts` `retries: env.ci ? 1 : 0`; docs/BEST-PRACTICES.md section 13 ("A test that passes
  on retry is reported as flaky. Fix it; do not raise the retry count"; the `--repeat-each=20 --retries=0` command).
- Never run this while another `mobilewright test` is running (VERIFIED.md: two runs at once break each other).

## Verified 2026-12-09 (recorded with AutoFill ON)

- `repeat`: iPhone 7 passed / 13 failed, Android 20/20 ("13 failed, 27 passed", 5.6 min). The iPhone failures came in
  streaks (4 in a row, then 7 in a row). An earlier lane run showed 40/40 passed: AutoFill had been left OFF, so the
  sheet never appeared. Always run `MW_AUTOFILL=on npm run setup:ios-simulator` first, and
  `npm run setup:ios-simulator` afterwards.
- `retry`: three recordings (1st: 3 failed / 7 passed; 2nd and 3rd: 1 failed / 9 passed). In all three, every iPhone
  run that failed also failed its retry, so no "flaky" line appeared. The narration now says exactly that (a retry
  right after a failure is not an independent try) and explains the flaky line without showing it.
- The sheet appears right after Sign in (seen in the footage).
