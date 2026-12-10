# 11.3 Installing the app, installApps: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/11-03-code/spec.json`).

## Files

- Starting code: `../11-02-choosing-a-device/mobilewright.config.ts`.
- `mobilewright.config.ts`: after the `add` edit (the `break` and `fix` edits cancel out). Checked by script.
- `test.spec.ts`: the sign-in title check.

## Before recording

- The iPhone simulator must NOT have Brew Stop installed, so the install is visible (uninstall it first,
  e.g. `xcrun simctl uninstall booted com.mwcourse.brewstop`). Capture the still `11-03/ios-home-no-app.png`
  (home screen without Brew Stop) before the run.
- After the recording, run `npm run setup:ios-simulator` again only if the simulator was erased (an uninstall
  does not change the AutoFill setting).

## Runs

- Copy `mobilewright.config.ts` to the repo root as `lesson.config.ts`; pass run:
  `npx mobilewright test --config lesson.config.ts 11-03`.
- Fail run: in `lesson.config.ts` change `'apps/BrewStop-sim.zip'` to `'apps/BrewStop.app'`, run again. No
  phone moves (the error is thrown before a device is allocated), so the fail step shows stills only.
- Delete `lesson.config.ts`. Terminal command line shown as `npx mobilewright test 11-03`. Replace the
  `/Users/you/...` path in `terminal.fail` with the real one only if it does not show private details;
  otherwise keep a neutral path.

## Facts and sources (Mobilewright 1.0.1)

- `installApps?: string | string[]` "App paths (APK/IPA) to install on the device before launching";
  `installTimeout` default 60000 ms (`mobilewright/dist/config.d.ts`).
- In `@mobilewright/test/dist/fixtures.js` the device fixture resolves the paths, checks each local file with
  `assertValidZipFile` (errors: `App file not found: <path>` / `"<path>" is not a valid ZIP file`) BEFORE
  allocating a device, then installs, then terminates and launches `bundleId`.
- Relative paths resolve "against the config file's directory (Playwright's convention), not the worker's or
  the mobilecli server's cwd" (`fixture-helpers.d.ts`, `resolveInstallAppPaths`).
- Cloud references such as `storage:` or `bs://` skip the local file check (`isRemoteAppReference`); not in
  the narration (section 30).

## TODO(verify)

- TODO(verify): the pass run installs the app on a simulator that doesn't have it, and the narration's
  "nothing happens on screen while it installs, then Brew Stop appears" matches what the recording shows.
- TODO(verify): how often the install happens. The fixture installs when the device pool says this app path
  isn't installed yet for that allocation (`client.isAppInstalled`); whether that means once per run or once
  per test was not checked. The narration avoids saying either.
- TODO(verify): the real fail message and how the list reporter prints it.
