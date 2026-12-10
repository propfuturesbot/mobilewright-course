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

## TODO(verify)

- The real counts. `terminal.repeat` and `terminal.retry` are guesses (13 failed / 27 passed; 1 failed / 3 flaky /
  6 passed). Replace them, and adjust `run_repeat` / `run_retry` narration if needed. If 20 iOS runs show NO failure,
  the sheet may only appear the first time per password: then this lecture needs another flaky example (VERIFIED.md's
  "same drink in two sizes" iOS failure is unexplained, so not a good substitute) — tell the owner.
- That Playwright's list reporter prints a separate "flaky" count line in this Playwright version (1.65).
- The narration says the sheet appears "right after Sign in": confirm in the footage.
