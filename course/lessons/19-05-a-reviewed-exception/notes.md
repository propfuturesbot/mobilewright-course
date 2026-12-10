# 19.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment `course/video/lectures/19-05-code/spec.json`, no phones.
- Code file: `save-password.spec.ts.txt`, a new practice test shown as `tests/auth/save-password.spec.ts`. It only ever
  exists in the sandbox (`19-02-.../sandbox.sh`), and is **only linted, never run on a phone** (the narration says so).
- Why the exception is genuine: the "Not Now" button belongs to iOS's Save Password sheet, so it can never carry a test
  ID (`LoginScreen.dismissSavePasswordIfShown` finds the same button by role, for the same reason). BEST-PRACTICES's
  checklist allows locator calls in a test for "a deliberate label or text assertion".
- Runs (real output, 2026-12-09, `platforms: []`, shown as `npm run lint:framework --silent`):
  - `flagged`: unedited -> `✗ tests/auth/save-password.spec.ts:14 [T2] ...`, 1 violation in 30 files, exit 1.
  - `allowed`: edit adds `// framework-allow T2: iOS sheet, no test ID` on the getByRole line -> `✓ 30 files`.
  - `noreason`: the same comment without the reason -> still `✓ 30 files`: the checker only matches
    `framework-allow <id>` (`tools/check-framework.mjs`), it never reads the reason. The lecture says this honestly:
    the reason is compulsory by review, not by the script.
- typecheck passes with the allowed version too (checked in the sandbox).
- The test's weak spot (`toBeHidden()` right after the menu loads would also pass if the sheet came a moment later) is
  left in on purpose: 19.6 opens with it.

## TODO(verify)

- None for facts.
