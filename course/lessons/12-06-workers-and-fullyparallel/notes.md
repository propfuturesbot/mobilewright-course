# 12.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment (`video/lectures/12-06-code/spec.json`).
- Start: sign-in screen on both phones. Only ONE iPhone simulator and ONE Android emulator booted (the `queue`
  run depends on there being a single Android phone).
- Three runs, three terminal/video keys (codewalk.py accepts any key present in both `terminal` and `videos`):
  - `one`: `--project=android --workers=1` (Android recorded; iPhone is a still).
  - `two`: `--workers=2` (both phones recorded; about 13 s per VERIFIED.md known issue 10).
  - `queue`: `--project=android --workers=2` (Android recorded; iPhone is a still).
  Put the real total time in each terminal summary line.
- NEVER record both projects with one worker: in Mobilewright 1.0.1 the second platform is never allocated and the
  run hangs until `allocationTimeout` (15 min), "device allocation timed out" (docs/VERIFIED.md known issue 10).
  `run_two` narrates this from that verified result; it is not recorded.
- Two `edit` steps (parallel -> serial -> parallel) are explanation only; no run in serial mode.
- Facts: `workers`, `fullyParallel` in config.d.ts; this repo sets `workers: target.workers` (MW_WORKERS, default 2)
  and `fullyParallel: target.workers > 1` (mobilewright.config.ts, src/config/targets.ts).
- TODO(verify): `test.describe.configure({ mode: 'parallel' | 'serial' })` on Mobilewright (Playwright API, allowed
  by the types, not yet run here).
- TODO(verify): with one emulator, `--project=android --workers=2` makes the second worker wait for the same phone
  and pass (the `queue` run). Given known issue 10, it could hang instead; if it does, drop the `queue` run and
  say in `run_two` that extra workers never get a phone.
