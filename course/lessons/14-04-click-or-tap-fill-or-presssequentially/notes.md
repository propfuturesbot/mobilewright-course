# 14.4 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~85 s) + IDE segment (`video/lectures/14-04-code/spec.json`). No deliberate failure.
- Start: sign-in screen; the test deep-links to `brewstop://help`. Both FAQs closed, form empty (fresh launch).
- Stills: `14-04/ios-login.png`, `android-login.png`, `ios-help.png`, `android-help.png`, `ios-faq-open.png` /
  `android-faq-open.png` (refund answer showing), `ios-typed.png` / `android-typed.png` (name and message filled,
  keyboard up).
- Android: one WebView session per `mobilewright test` process (docs/VERIFIED.md known issue 9).
- Behaviour described, from `node_modules/@mobilewright/core/dist/web-locator.js` (1.0.1) and the WebViews guide:
  `click()` = wait visible+enabled, then `el.click()` in the page; `tap()` = wait visible+enabled+stable, scroll into
  view, native tap at the element's centre scaled to the WebView's on-screen bounds; `fill()` = set value in page +
  input/change events; `pressSequentially()` = native tap until focused (2 tries), then `typeText` per key, appends;
  `tap()`/`pressSequentially()` throw on a page with no device behind it.
- Verified on device already: web `fill()` and `tap()` (tests/help: `#fb-name`, `#fb-message`, `#fb-send`).

## TODO(verify)

- `page.getByText('Can I get a refund?').click()` opens the `<details>` in the WebView, and `.tap()` closes it.
- Playwright `toBeVisible()` / `toBeHidden()` on `#faq-refund-answer` inside open / closed `<details>` on both
  WebViews (closed details content should have no box, so hidden).
- `pressSequentially('Lovely latte')` on the `<textarea>` on both phones (never run in this repo); the space key goes
  through `typeText`. If the Android keyboard covers the textarea and the tap misses, note it and use a shorter page
  scroll or drop the step.
- `toHaveValue` on web locators (never run in this repo).
- Pass timings are placeholders.
- 2026-12-09: the Android hang (VERIFIED.md issue 9) is caused by a frozen Google Messages app, not by a second
  web-view session. The recording commands force-stop Messages first (`adb shell am force-stop
  com.google.android.apps.messaging`); with that, 14.3, 14.4 and 14.5 also pass together in one run.
