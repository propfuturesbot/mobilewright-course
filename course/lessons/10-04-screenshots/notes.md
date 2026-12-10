# 10.4 Screenshots: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/10-04-code/spec.json`).

## Facts and where they come from (Mobilewright 1.0.1)

- `screen.screenshot(opts?: ScreenshotOptions): Promise<Buffer>`, options `format`, `quality`, `scale`, `path`,
  `clip` (`node_modules/@mobilewright/protocol/dist/types.d.ts`, `@mobilewright/core/dist/screen.d.ts`).
  README shows `{ path, format: 'jpeg', quality: 80 }`.
- `locator.screenshot(opts?: { timeout? }): Promise<Buffer>`, "cropped PNG Buffer" (core `locator.d.ts`, README).
- The `screenshot` option: `'off' | 'on' | 'only-on-failure' | 'on-first-failure'`, default `'only-on-failure'`
  (`mobilewright/dist/config.d.ts`; `@mobilewright/test/dist/fixtures.js` defaults it and attaches the picture
  as `screenshot-on-failure`). The repo's `mobilewright.config.ts` sets `use.screenshot: 'only-on-failure'`.
- `testInfo.outputPath` and `testInfo.attach` are Playwright Test APIs; `@mobilewright/test` extends
  Playwright Test, and its own fixtures use `testInfo.attach` for the failure screenshot.
- `screenshot` is a worker-scoped option in `@mobilewright/test` (fixtures.js), so `test.use({ screenshot })`
  must be top-level in a file. Lecture 11.5 shows this; 10.4 doesn't need it.

## Run

- `npx mobilewright test 10-04` with the project config. Start: app on the sign-in screen.
- Pass run, then the `edit` (`'$5.00'` -> `'$6.00'`) and a fail run. For the fail recording, run a copy of
  `test.spec.ts` with that one change (don't commit the broken copy).
- After the pass run, open `test-results/` and check `cart.png` exists in each test's folder, and open
  `npx mobilewright show-report` to see "cart total" attached. The narration says both.
- Stills: `10-04/ios-login.png`, `android-login.png`, `ios-cart.png`, `android-cart.png`.

## TODO(verify)

- TODO(verify): the test passes on both phones, `cart.png` lands in each test's own folder under
  `test-results/`, and the "cart total" attachment shows in the HTML report.
- TODO(verify): `total.screenshot()` on the iPhone, where React Native text is reported twice
  (docs/VERIFIED.md). `getText()` on a duplicated text works (lesson 8.8), and both use the same lookup
  (`resolveVisible` in core `locator.d.ts`), so it is expected to work.
- TODO(verify): the list reporter prints `attachment #1: screenshot-on-failure (image/png)` under each failure
  (the `run_fail` narration points at it). The repo config also attaches the view tree on failure
  (`viewTree: 'on-failure'`), so expect a second attachment line; that is fine.
- TODO(verify) (from COURSE.md, Section 10): video recording. `@mobilewright/test/dist/fixtures.js` reads
  Playwright's `video` option (`'on'` or `'retain-on-failure'`) and calls `device.startRecording`, attaching
  `video` to the report. Not mentioned in the narration until it has been run on both phones.
