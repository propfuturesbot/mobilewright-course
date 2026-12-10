# 14.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment (`video/lectures/14-05-code/spec.json`).
- Start: sign-in screen; the test deep-links to `brewstop://help`. No "Feedback received" line yet (fresh launch).
- Stills: `14-05/ios-login.png`, `android-login.png`, `ios-help.png`, `android-help.png`, `ios-filled.png` /
  `android-filled.png` (form filled), `ios-received.png` / `android-received.png` (thanks line in the page AND the
  native "Feedback received from Asha about order" line above it).
- The code is `tests/help/help-webview.spec.ts` "sending feedback reaches the app" written flat (no screen object):
  same selectors, same texts. Passed on iOS in the full suite, and on Android when run alone (docs/VERIFIED.md).
- Android: one WebView session per `mobilewright test` process (VERIFIED.md known issue 9). Record pass and fail as
  separate runs; cold-boot the emulator first if a WebView run hung earlier.
- Deliberate failure: insert `await page.locator('#fb-topic').selectOption('app');` before the Send tap (see `break`).
  VERIFIED.md known issue 8: it compiles, and Mobilewright 1.0.1 throws "selectOption is not a function" at run time.
- Section 17 is named in the narration ("they'll move into a screen object"): COURSE.md section 17 builds the layers;
  `src/screens/help.screen.ts` is the result.

## TODO(verify)

- The exact `fail` error line (TypeError wording, and whether the stack names `selectOption`); replace the terminal.
  If the error only shows on one phone, change "on both phones" in the `run_fail` step.
- Pass timings are placeholders.
- 2026-12-09: the Android hang (VERIFIED.md issue 9) is caused by a frozen Google Messages app, not by a second
  web-view session. The recording commands force-stop Messages first (`adb shell am force-stop
  com.google.android.apps.messaging`); with that, 14.3, 14.4 and 14.5 also pass together in one run.
