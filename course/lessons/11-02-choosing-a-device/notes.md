# 11.2 Choosing a device: notes for the recording lane

Lecture shape: CourseSmith opener -> IDE segment (`course/video/lectures/11-02-code/spec.json`).

## Files

- Starting code: `../11-01-the-config-file/mobilewright.config.ts` (platform `'ios'`).
- `mobilewright.config.ts`: the result after the three `edit` steps (checked by script: identical).
- `test.spec.ts`: the sign-in title check.

## Runs

1. `npx mobilewright devices`: record the real output and paste it into `terminal.devices` (the spec's table is a
   guess at the format). The `devices_run` narration lists the columns "name, platform, simulator/emulator/real,
   OS version, ID": adjust it to the real columns.
2. Copy this folder's `mobilewright.config.ts` to the repo root as `lesson.config.ts`, run
   `npx mobilewright test --config lesson.config.ts 11-02`, delete the copy. Show the command as
   `npx mobilewright test 11-02` in the terminal.

## Facts and sources (Mobilewright 1.0.1)

- `deviceType?: 'simulator' | 'emulator' | 'real'`, `deviceName?: RegExp` ("e.g. /iPhone 17/"),
  `osVersion?: string` ("17" any 17.x, "26.0" exactly, ">=17 <19"), `deviceId?: string` "(local drivers only)":
  `node_modules/mobilewright/dist/config.d.ts`.
- The fixture passes `deviceName.source` as a pattern to the device pool (`@mobilewright/test/dist/fixtures.js`).
- The machine verified in docs/VERIFIED.md has an iPhone 18 Pro simulator on iOS 27.2, hence `osVersion: '27'`.

## TODO(verify)

- TODO(verify): the run passes with all four filters on the course Mac (iPhone 18 Pro, iOS 27.2).
- TODO(verify): the exact columns of `npx mobilewright devices`.
- TODO(verify), optional extra: what happens when no device matches (e.g. `osVersion: '16'`). The pool treats
  "no device available" as temporary and re-queues (`@mobilewright/protocol` `NoDeviceAvailableError`), and
  `allocationTimeout` defaults to 15 minutes, so a local run may hang instead of failing fast. Not in the
  narration. If it fails fast with a clear message, it would make a good `edit` + `fail` run here.
