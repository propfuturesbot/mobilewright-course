# 11.1 The config file: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/11-01-code/spec.json`).

## Files

- `mobilewright.config.ts`: the lesson copy typed in the IDE (platform `'ios'`). It is written for the
  **project root** (`testDir: '.'` is the root). The lecture's `edit` then changes `'ios'` to `'android'`.
- `test.spec.ts`: a one-line check (sign-in title), the test both runs execute. Same text as the 6.4 lesson's
  first test, which is device-verified.

## How to record the runs (do not overwrite the repo's real config)

1. Copy this folder's `mobilewright.config.ts` to the repo root as `lesson.config.ts`.
2. iPhone run: `npx mobilewright test --config lesson.config.ts 11-01`.
3. In `lesson.config.ts` change `'ios'` to `'android'`; Android run: same command.
4. Delete `lesson.config.ts`.
5. The video terminal shows `npx mobilewright test 11-01`: edit the first terminal line after pasting the
   real output.

Each run uses one phone. The other phone shows its sign-in still (`11-01/ios-login.png`,
`11-01/android-login.png`) during that run; the `videos` entries already say which is video and which is still.

## Facts and sources (Mobilewright 1.0.1)

- Config file lookup: `mobilewright.config.{ts,js,mts,mjs,cts,cjs}` in the current folder, or `--config`
  (`node_modules/mobilewright/dist/cli.js`).
- `testDir` default "config file directory"; `testMatch` default `**/*.{test,spec}.{js,ts,mjs}`;
  `autoAppLaunch` "Terminate and launch the app (bundleId) before each test. Default: true"
  (`mobilewright/dist/config.d.ts`).
- `defineConfig` sets `workers: 1` unless you set it (`mobilewright/dist/config.js`): the "default we'll meet
  in lecture seven".
- Same bundle ID on iOS and Android for Brew Stop: `src/config/env.ts` (`com.mwcourse.brewstop`).

## TODO(verify)

- TODO(verify): with top-level `platform: 'ios'` and no `deviceName`, Mobilewright picks the booted iPhone
  simulator without complaint (the README's minimal config does this, with `deviceName`). If it errors or picks
  something else, add `deviceName: /iPhone/` to the lesson copy and say so.
- TODO(verify): both runs pass, and the other phone really does nothing during each run.
- TODO(verify): the real list-reporter lines (the spec's `terminal` is a guess).
