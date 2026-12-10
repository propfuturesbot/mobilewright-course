# 11.5 Overriding settings with test.use: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/11-05-code/spec.json`).

## Files

- `test.spec.ts`: the file typed in the IDE (tab name `sign-in-options.spec.ts`). Runs with the repo's real
  config (it has the ios and android projects), so `{spec}` works directly.

## Runs (see `recordings` in spec.json)

- pass: `npx mobilewright test {spec}`, both phones, app on the sign-in screen.
- report (MANUAL): after the pass run, `npx mobilewright show-report`, open a passing test, scroll to its
  attachments and capture the screenshot that was attached for a PASSING test -> `11-05/report-screenshot-on-pass.png`.
- fail: the same command on a copy with the `edit` applied (screenshot inside the describe). No phone moves:
  the error is raised while loading the file.

## Facts and sources (Mobilewright 1.0.1)

- Test-scoped options (can be set in a describe): `platform`, `deviceId`, `deviceName`, `deviceType`,
  `osVersion`, `bundleId`, `installApps`, `autoAppLaunch`, `viewTree`
  (`node_modules/@mobilewright/test/dist/fixtures.d.ts` and `fixtures.js`).
- `screenshot` is declared `{ scope: 'worker', option: true }` in `@mobilewright/test/dist/fixtures.js`
  (`SCREENSHOT_DEFAULT`), so Playwright refuses it inside a describe.
- `animations` is not a fixture at all; it is read only from the config's `use` (`fixture-helpers.js`,
  `connectOptionsFor`).

## TODO(verify)

- TODO(verify): the exact Playwright error text for `test.use({ screenshot })` in a describe (the spec's
  `terminal.fail` is from memory of Playwright's message).
- TODO(verify): the narration says Mobilewright reads the action timeout from the config's `use`. In
  `fixture-helpers.js`, `connectOptionsFor` passes `merged.use?.actionTimeout`, where `merged.use` is the config's
  and the project's `use`, not `test.use`. Confirm on a device that `test.use({ actionTimeout: 1 })` has no effect
  on a tap; if it does have an effect, delete that sentence from the `what_can` step.
- TODO(verify): `screenshot: 'on'` attaches a screenshot to passing tests in the HTML report.
- TODO(verify): `toBeDisabled()` on `login-submit` with empty fields passes on both phones as a fresh launch
  (tests/auth/login.spec.ts does the same through the screen object).
