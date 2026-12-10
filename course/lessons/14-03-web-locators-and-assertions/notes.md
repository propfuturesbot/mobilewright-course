# 14.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment (`video/lectures/14-03-code/spec.json`).
- Start: app on the sign-in screen; the test deep-links to `brewstop://help`. The feedback form must be untouched
  (fresh app launch does this: the runner restarts the app before each test).
- Stills: `14-03/ios-login.png`, `android-login.png`, `ios-help.png`, `android-help.png`.
- Android: one WebView session per `mobilewright test` process (docs/VERIFIED.md known issue 9). Record pass and fail
  as separate runs; cold-boot the emulator if a WebView run hung earlier.
- Deliberate failure: `.toHaveText('Send feedback');` -> `.toHaveText('Send');` (line 21). Playwright's `toHaveText`
  with a string is a full match (after whitespace normalising), so this should fail on both phones.
- HTML facts (demo-app/src/screens/HelpScreen.tsx): `<h1 id="help-heading">`, `<label for="fb-name">Your name</label>`,
  `<textarea placeholder="Tell us more">`, `<button data-testid="fb-send">Send feedback</button>`, two `<details>`.
- Only line 12-13 (`locator('#help-heading')` + `toHaveText`) is already verified on device (tests/help).

## TODO(verify)

Run on both phones before recording; drop any line that fails and its narration step:
- `page.getByRole('heading', { name: 'Help and feedback' })` + `toBeVisible()`.
- `page.getByLabel('Your name')` (label `for=` link) + `toBeEmpty()`.
- `page.getByPlaceholder('Tell us more')` on a `<textarea>` + `toBeVisible()`.
- `page.getByTestId('fb-send')` resolving `data-testid` + `toHaveText('Send feedback')`.
- `page.locator('details')` + `toHaveCount(2)`.
- The real `fail` message wording (Playwright's expect on a Mobilewright web locator); replace the terminal lines.
- Narration says `toContainText` exists for partial matches: it is a Playwright web matcher; confirm Mobilewright's web
  locator supports it (`web-expect-matcher`) or drop that sentence.
- 2026-12-09: the Android hang (VERIFIED.md issue 9) is caused by a frozen Google Messages app, not by a second
  web-view session. The recording commands force-stop Messages first (`adb shell am force-stop
  com.google.android.apps.messaging`); with that, 14.3, 14.4 and 14.5 also pass together in one run.
