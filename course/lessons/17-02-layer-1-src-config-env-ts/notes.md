# 17.2 notes for the recording lane

- Type: demo (framework walk). Opener (`opener.md`, ~80 s) + IDE segment (`video/lectures/17-02-code/spec.json`).
  No phones (`"phones": []`): nothing runs on a device.
- Code shown: `env.ts.txt` here = the WHOLE of `src/config/env.ts`, re-wrapped to <= 68 characters. Checked
  token-for-token against the real file (TypeScript AST leaves and comment words identical). The only visible
  difference is line breaks. The narration says so in the `open` step. Tab name `env.ts`, explorer tree set to
  `src/config/`.
- Rule named: C1 (`tools/check-framework.mjs`: "Only src/config reads environment variables. Import `env`.").
  T6 (no account literals in tests) is covered in 17.5.
- Runs (all terminal only, no device):
  - `where`: `grep -rl "process.env" src tests`. Real output at writing time: `src/config/targets.ts`, then
    `src/config/env.ts` (grep's directory order).
  - `lint`: `npm run lint:framework`. Real output at writing time (2026-12-09), copied into `terminal.lint`.
  - `badtarget`: `MW_TARGET=moon npx mobilewright test --list`, expected to FAIL at config load with the error
    thrown in env.ts. It lists tests only; it does not touch a device.
- `process.loadEnvFile` hover text: Node's documented behaviour (existing variables are not overridden).
- "which the config uses to switch retries on": `mobilewright.config.ts` has `retries: env.ci ? 1 : 0` and
  `forbidOnly: env.ci`.

## TODO(verify)

- `badtarget`: the exact error output (Playwright prints "Error: ..." plus a stack trace pointing at
  src/config/env.ts). Replace the placeholder lines with the real first lines; keep the narration if the message
  appears. If the lane's local `.env` sets MW_TARGET, the shell value still wins (loadEnvFile does not override).
- `where`: confirm the order of the two lines.
