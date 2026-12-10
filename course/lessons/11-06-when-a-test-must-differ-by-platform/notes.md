# 11.6 When a test must differ by platform: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/11-06-code/spec.json`).

## Files

- `test.spec.ts`: typed in the IDE (tab `links-and-back.spec.ts`), with the helper `openLink` inline so it is
  visible. Runs with the repo's real config (its projects set `use.platform`, which the `platform` fixture reads).

## Run

- `npx mobilewright test {spec} --workers=2` (one worker cannot cover both projects: docs/VERIFIED.md known issue 10), both phones, start on the sign-in screen (the link signs Demo in).
- Expected: iOS 1 passed + 1 skipped; Android 2 passed.

## Facts and sources

- `platform` fixture: `'ios' | 'android' | undefined`, an option fixture filled from the project's `use.platform`
  (`node_modules/@mobilewright/test/dist/fixtures.d.ts`, `fixtures.js`). A top-level `platform` in the config is
  used to pick the device but does NOT fill this fixture (`mergeDeviceConfig` in `fixture-helpers.js`), which is
  why `src/fixtures/index.ts` throws "Every project in mobilewright.config.ts must set use.platform".
- iPhone "Open in 'Brew Stop'?" prompt and Android's lack of it: docs/VERIFIED.md, `src/utils/navigator.ts`.
- `screen.goBack()` on Android, `item-back` on iOS: lesson 8.7.
- Describe-level skip with fixtures: `tests/auth/first-launch.spec.ts`.

## TODO(verify)

- TODO(verify): the file passes on both phones with the expected skip (all its patterns are verified elsewhere:
  lessons 8.7, 8.8; the in-test `test.skip(condition, description)` form is Playwright's and not yet run here).
- TODO(verify): how the list reporter prints the skipped test (spec terminal shows `- [ios] ...`).
