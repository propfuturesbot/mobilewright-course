# 10.5 Turning animations off: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/10-05-code/spec.json`).

## Files

- `mobilewright.config.before.ts`: the config as the lecture opens it (`code_from`).
- `mobilewright.config.ts`: the same file after the one `edit` (adds `animations: 'off'`).
- Both are short lesson copies written for the project root (paths like `apps/BrewStop.apk`), not the repo's
  real `mobilewright.config.ts`, which is longer (env, providers, reporters) and is covered in section 17.
- No test file of its own: the run uses lesson 10.4's test.

## Facts and sources (Mobilewright 1.0.1)

- `animations?: 'on' | 'off'` in `MobilewrightUseOptions`; "If omitted, the device is left unchanged"
  (`node_modules/mobilewright/dist/config.d.ts`).
- Only read from the config's `use` (shared or per project): `connectOptionsFor` in
  `@mobilewright/test/dist/fixture-helpers.js` passes `merged.use?.animations` as a device setting. It is not
  a test fixture, so `test.use` cannot set it.
- "Fire-and-forget: settings are not restored on disconnect" (`@mobilewright/core/dist/device.js`,
  `applyDeviceSettings`). The local driver sends `device.settings.apply` to mobilecli.

## Run

- Copy `mobilewright.config.ts` to the repo root as `lesson.config.ts` and run
  `npx mobilewright test --config lesson.config.ts 10-04`. In the video's terminal the command line reads
  `npx mobilewright test 10-04`; edit the first terminal line to that after pasting the real output.
- Start: app on the sign-in screen, animations ON on both phones before the run (so the change is visible).
- Afterwards set them back on by hand, or run once with `animations: 'on'` (and check that this works: it is
  part of the narration's "set it to on, and run once").

## TODO(verify)

- TODO(verify): `animations: 'off'` works on the iPhone simulator as well as the Android emulator
  (mobilecli's `device.settings.apply`). If it is Android-only, change the `method`, `run_pass` and opener
  scene 3 narration ("Both iOS and Android can switch their system animations off").
- TODO(verify): with animations off, React Native's own screen transitions in Brew Stop also stop (the
  narration says "No sliding, no fading. The cart just appears"). On Android, system animator scales affect
  RN animations; on iOS this is unknown.
- TODO(verify): the setting stays after the run (source comment says so) and `animations: 'on'` restores it.
- TODO(verify): COURSE.md says "faster runs". The narration does not claim speed. Time `npx mobilewright test 10-04`
  with and without the line; if it is clearly faster, add one sentence to `run_pass`.
