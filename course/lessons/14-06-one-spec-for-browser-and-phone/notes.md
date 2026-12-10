# 14.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment (`video/lectures/14-06-code/spec.json`).
- Files in this folder:
  - `test.spec.ts`: the phone test (shared body `sendFeedback(page: Page)` + Mobilewright test). Run on both phones.
  - `browser.pw.ts`: the browser test. It is EXACTLY `test.spec.ts` after the two `edit` steps (checked by script when
    the spec was written). Same body, character for character.
  - `help.html`: a copy of `HELP_HTML` from `demo-app/src/screens/HelpScreen.tsx`. Keep it in sync if the app changes.
  - `playwright.config.ts`: runs only `*.pw.ts` in this folder in Chromium. Mobilewright's config only matches
    `*.spec.ts`, so the browser test never runs on a phone, and `npm run test:lessons` never runs it.
- Phone run: `npx mobilewright test course/lessons/14-06-one-spec-for-browser-and-phone` (one WebView session per
  process on Android: VERIFIED.md known issue 9).
- Browser run (the `run_browser` step): `npx playwright test --config course/lessons/14-06-one-spec-for-browser-and-phone/playwright.config.ts`.
  It needs Playwright's Chromium: `npx playwright install chromium` is a DOWNLOAD (ask the owner first). Capture a still
  `14-06/browser-thanks.png` of the page with the thanks line (e.g. run once headed, `--headed`, and screenshot).
- Stills: `14-06/ios-login.png`, `android-login.png`, `ios-help.png`, `android-help.png`, `browser-thanks.png`.
- No deliberate failure (the two `edit` steps are the lecture's turn, not a break).
- Why `click()` in the shared body: Playwright's browser `tap()` needs `hasTouch` in the context; Mobilewright's
  WebView `tap()` needs a device. `click()` and `fill()` work in both (WebViews guide; web-locator.js).
- The `method` hover's claim comes from `node_modules/@mobilewright/core/dist/page.d.ts`:
  `export interface MobileWebViewPage extends PlaywrightPage {}`.

## TODO(verify)

- The phone test: synthetic `click()` on `#fb-send` submits the form in the WebView (only `tap()` is verified there).
- (Done: `npx tsc --noEmit -p .` passes with both files, so `MobileWebViewPage` -> `Page` and `__dirname` compile.)
- The browser run passes and its real terminal output (replace `terminal.browser`).
- CodeWalk: a `run` step with no `videos` entry and its own `phones` (one CHROMIUM still) renders correctly; and two
  consecutive `edit` steps work. If not, merge them into one edit step.
- COURSE.md says "the same test body run by Playwright in a browser and by Mobilewright in the app": this lecture does
  that with a shared function, not one test file run by both runners. Confirm the owner is happy with that framing.
