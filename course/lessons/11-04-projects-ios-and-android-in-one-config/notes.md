# 11.4 Projects, iOS and Android in one config: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/11-04-code/spec.json`).

## Files

- `mobilewright.config.ts`: typed from an empty file in the IDE (no edits). Written for the repo root.
  Deliberately compact (each project's `use` on three lines) so it fits beside the phones.
- `test.spec.ts`: the sign-in title check.
- The real repo config builds the same two projects in `src/config/targets.ts` (`resolveTarget`, case `local`).

## Runs (see `recordings` in spec.json)

- Both: copy the config to the repo root as `lesson.config.ts`, `npx mobilewright test --config lesson.config.ts 11-04 --workers=2`
  (one worker cannot cover both projects: docs/VERIFIED.md known issue 10; 11.7 teaches it).
- Android only: same, plus `--project=android`.
- Delete `lesson.config.ts`. Show the commands as `npx mobilewright test 11-04 --workers=2` (and `... --project=android`).
- The `--project=android` run is one project, so one worker is fine.

## Facts and sources (Mobilewright 1.0.1)

- `MobilewrightProjectConfig.name`: "Project name — visible in reports and used with --project filter";
  `use?: MobilewrightUseOptions` per project (`mobilewright/dist/config.d.ts`).
- `--project <name...>` (`mobilewright/dist/cli.js`); `test:ios` / `test:android` scripts in `package.json`.

## TODO(verify)

- TODO(verify): both runs pass with this compact config (no `deviceType`, no `osVersion`).
