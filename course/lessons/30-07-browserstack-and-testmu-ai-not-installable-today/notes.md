# 30.7 notes for the recording lane

- Type: demo. Opener (3 scenes, about 1.5 min) + IDE segment `30-07-code`, file `terminal.sh` (bash), code from
  `peer-check.sh.txt`.
- Runs `bs`, `tmu`, `tb`: real `npm view ... peerDependencies`, terminal only. Output checked 2026-12-09 and already in
  the spec: browserstack 0.1.1 -> core/protocol/mobilewright `>=0.0.53 <0.1.0`; testmuai 0.1.0 -> protocol
  `>=0.0.56 <0.1.0`; testingbot 0.8.0 -> protocol `>=0.0.53 <0.1.0 || ^1.0.0`, testingbot-tunnel-launcher `>=1.1.0`
  (optional peer).
- Run `install` is MANUAL: only in a scratch copy of the repo, never in the real one.
- Step `code_path` paraphrases the `load()` error in src/config/targets.ts.

## TODO(verify)

- `install` terminal is a placeholder written from npm's usual ERESOLVE format: replace with the real text.
- On recording day, re-run the three npm view commands. If BrowserStack or TestMu now allow ^1.0.0, stop: per
  COURSE.md, 30.7 becomes a full walkthrough.

## Recorded 2026-12-10

- `npm view` re-run: @browserstack/mobilewright is now **0.2.0**, peers `>=0.0.60 <0.1.0` (still not 1.x);
  testmuai and testingbot unchanged. `run_bs` narration says BrowserStack shipped a new version during writing.
- `install`: real ERESOLVE text from a scratch copy (exit 1), against @browserstack/mobilewright@0.2.0.
