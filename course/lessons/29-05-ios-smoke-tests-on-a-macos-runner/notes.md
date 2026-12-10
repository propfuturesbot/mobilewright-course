# 29.5 notes for the recording lane

- Type: demo. Opener (3 scenes, about 80 s) + IDE segment `29-05-code`, file `ios-smoke.yml` shown as pr.yml: the
  `ios-smoke` job without its upload step.
- Re-wrap (checked): the `UDID=$(...)` line is split over four lines (a `\` before the pipe, and newlines inside
  jq's single-quoted filter, which jq ignores). Same result as the original on sample JSON (both print the same UDID).
- Run `pick` is REAL and terminal-only: the job's selection on the recording Mac, printing name + UDID. It only
  lists simulators (read-only). `show` hides the long filter.
- One MANUAL capture (`gh_ios`).
- Narration fact: CI does not run `npm run setup:ios-simulator`, so the "Save Password?" sheet can appear;
  `LoginScreen.dismissSavePasswordIfShown` (src/screens/login.screen.ts, called from src/flows/auth.flow.ts) taps
  "Not Now" (docs/VERIFIED.md, known issues).

## TODO(verify)

- BLOCKER: never run on GitHub. Prove simulator boot + the iOS smoke tests on macos-latest first.
- `why_last`: "the list is grouped by iOS version, so last usually means the newest iOS" is an assumption about the
  order of `xcrun simctl list --json`. Check on a macos-latest runner which iPhone `last` picks (print it in the log).
  If it is not the newest, change the narration (and tell the owner the step name says "newest").
- `pick` and `gh_ios` terminals are placeholders.
- Whether the "Save Password?" sheet appears on a CI simulator, and the smoke tests still pass.
