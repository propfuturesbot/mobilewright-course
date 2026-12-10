# 9.9 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/09-09-code/spec.json`). One test. Last lecture of section 9;
  the outro hands over to 10.1 "Recording a test with Codegen".
- Start: app on the empty sign-in form. Settings defaults: Order updates ON, Marketing OFF, Save name disabled,
  email line "Signed in as demo@brewstop.app".
- Stills: `09-09/ios-settings.png`/`android-settings.png`.
- Deliberate failure: `Signed in as demo@brewstop.app` → `Signed in as someone@brewstop.app` (matches script.md's
  Break line; the re-wrap keeps the string on one line, 15).
- TODO(verify): the fail run. The narration says "the three checks after it still ran, and passed" and points at
  the steps in the report, so the recording should end on (or cut to) the HTML report's step list for this test.
  Source supports it (`@mobilewright/test/dist/fixtures.js`: soft failures call `_failWithError` and keep running),
  and the passing lesson proves `expect.soft` works on locator assertions (COURSE.md's open question), but the
  failing path has not been run on a device.
- "A failing soft check still waits its full five seconds": follows from soft using the same retrying assertion
  (`expect.js`); not timed on a device.
- Code: re-wrapped to 68 chars only (each soft check with a message is now four lines, Prettier-style). Same title.
