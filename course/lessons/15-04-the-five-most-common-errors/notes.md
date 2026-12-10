# 15.4 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~85 s) + IDE segment (`video/lectures/15-04-code/spec.json`).
- `test.spec.ts` is lesson 1.1's test, unchanged. iOS: AutoFill must be off (`npm run setup:ios-simulator`), or the
  Save Password sheet adds a sixth error to the video.
- Five runs, in order. Only `notfound` and `notenabled` are filmed on the phones; the other three are terminal-only
  (the run step keeps the stills given in the step before it).
  1. `nodevice`: shut the iPhone simulator down (`xcrun simctl shutdown <udid>`), then
     `npx mobilewright test course/lessons/15-04-the-five-most-common-errors --project=ios`. Still:
     `15-04/ios-off.png` (a dark/blank simulator frame or a "Simulator not running" card). Boot it again after.
     Error source: `driver-mobilecli/dist/driver.js` "no device matches criteria ... Available: ... / No devices found."
  2. `bundle`: `APP_BUNDLE_ID=com.mwcourse.brewstopp npx mobilewright test course/lessons/15-04-the-five-most-common-errors`.
     `APP_BUNDLE_ID` is read in `src/config/env.ts` (default `com.mwcourse.brewstop`). docs/SETUP-MAC.md troubleshooting:
     "A test times out on the first action | The app is not installed, or the wrong bundle ID".
  3. `notfound`: the `e3_edit` copy (`login-mail`). Error from `core/dist/locator.js`:
     "Locator: no matching element found after 5000ms" (local actionTimeout is 5000, `src/config/targets.ts`).
  4. `notenabled`: the `e4_edit` copy (password lines removed). Error: "Locator: element found but not enabled after
     5000ms". The disabled-until-both-filled behaviour is verified by tests/auth/login.spec.ts.
  5. `timeout`: NOT reproduced on camera (it leaves the simulator stuck). It is the real failure from building the course:
     docs/VERIFIED.md "iPhone: 'Open in Brew Stop?' prompt" ("every later test fails in about 1 ms with 'launchApp: timed
     out waiting ... to be in foreground'"); the message format is `core/dist/device.js` line 126. Still:
     `15-04/ios-open-prompt.png` (the prompt; reuse 8.1's capture if it exists).
- The `nodevice` narration says Mobilewright doesn't start simulators: COURSE.md 3.x Remember.

## TODO(verify)

- `bundle`: the real error and where it fails (launch vs first step). The `terminal.bundle` lines are a guess and the
  narration says "fails at launch, or on the very first step" to cover both. If the wrong ID makes the runner try to
  install from `installApps` instead, describe what really happens.
- `nodevice`: the real output (whether the test is listed as failed, or the run aborts before tests) and the exact
  criteria JSON. Replace `terminal.nodevice`.
- `notfound`/`notenabled`: confirm the exact wording and that both phones fail the same way. Replace the terminals.
- `timeout`: the terminal is reconstructed from VERIFIED.md; mark it on screen as "from an earlier run" if the owner wants.
