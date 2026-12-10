# 17.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment (`video/lectures/17-07-code/spec.json`).
- Code shown: `login.screen.ts.txt` here = the whole of `src/screens/login.screen.ts`, re-wrapped to <= 68
  characters (checked token-for-token against the real file). 50 lines.
- The run is the REAL suite file, not a lesson file: `npx mobilewright test tests/auth/login.spec.ts` (4 tests x
  2 phones). It uses `auth.signInThroughForm` (test 1) and `loginScreen.signIn` / getters (tests 2-4).
  Start: sign-in screen, signed out.
- Narration order in `run_pass` follows the file order; with 1 worker the lane may run all iOS first, then Android
  (or interleaved). Trim the clips so the voice-over matches; if the order differs, keep the narration generic.
- Stills: `17-07/ios-login.png`, `android-login.png`; `ios-save-password.png` (iOS "Save Password?" sheet over the
  menu, captured with AutoFill ON on the simulator; if it cannot be captured, use `ios-menu.png` and say nothing
  different) and `android-menu.png`.
- Facts: Save Password sheet story: docs/VERIFIED.md and lecture 15.1. First-launch banner test:
  tests/auth/first-launch.spec.ts (visible, dismiss, hidden).
- Rules named: S1, S2 (screens), T2 (tests do not call `screen.getBy...`).

## TODO(verify)

- Terminal `pass` output is a placeholder: replace with the real list-reporter lines (file path format, long titles,
  timings).
- `ios-save-password.png`: confirm it can be captured (simulator with AutoFill on).
