# 11.7 Both phones at the same time: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/11-07-code/spec.json`).

## The finding this lecture teaches (docs/VERIFIED.md, known issue 10, verified 2026-12-09)

With `workers: 1` (the `defineConfig` default) and both projects, the iOS test passes, then the Android test
waits for a device until `use.allocationTimeout` (15 minutes) and fails with "device allocation timed out".
With `--workers=2` the same run passes in about 13 s. One project at a time (`--project=ios`) is fine with one
worker. The repo's `src/config/targets.ts` now defaults local runs to `MW_WORKERS ?? 2`.

## Files

- Starting code: `../11-04-projects-ios-and-android-in-one-config/mobilewright.config.ts` (no `workers`).
- `mobilewright.config.ts`: after the one `edit` (adds `workers: 2`). Checked by script.
- `test.spec.ts`: the sign-in title check.

## Runs (see `recordings` in spec.json)

- fail: the 11.4 config copied to `lesson.config.ts`, `npx mobilewright test --config lesson.config.ts 11-07`.
  It takes 15 minutes. Trim the wait in the video (the narration says the wait was cut). Paste the real error.
- pass: this folder's config, same command. Both phones booted; record both screens (they start together).
- Delete `lesson.config.ts` after each. Terminal command shown as `npx mobilewright test 11-07`.

## Facts and sources (Mobilewright 1.0.1)

- `defineConfig` spreads `{ workers: 1, ...config }` (`node_modules/mobilewright/dist/config.js`).
- `-j, --workers <workers>` (`mobilewright/dist/cli.js`).
- Never two `mobilewright test` processes at once (docs/VERIFIED.md, Known issues).
- `MW_WORKERS ?? 2` for local runs (`src/config/targets.ts`).

## TODO(verify)

- TODO(verify): the exact fail text and the pass time (the spec says about 13 s, from VERIFIED.md).
