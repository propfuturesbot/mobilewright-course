# 30.2 notes for the recording lane

- Type: demo. Opener (4 scenes, about 2 min) + IDE segment `30-02-code`, file `targets.ts` (shown tab), code from
  `targets.ts.txt`: excerpts of src/config/env.ts (target check), src/config/targets.ts (cloud settings, `local`
  case, start of `testingbot` case, `need()`), and mobilewright.config.ts, re-wrapped Prettier-style to <= 68 chars.
  The `local` iOS project is shortened with `/* ... */`.
- No phones. Both runs are terminal-only (`platforms: []`), need no account, and should fail at config load:
  - `bad`: `MW_TARGET=nope npx mobilewright test tests --list` -> env.ts throws `MW_TARGET="nope" is not valid. Use one
    of: local, testingbot, saucelabs, mobilenext, browserstack, testmu`.
  - `nokeys`: `env -u TESTINGBOT_KEY -u TESTINGBOT_SECRET MW_TARGET=testingbot npx mobilewright test tests --list`
    (shown without the `env -u` part) -> targets.ts `need()` throws `needs the TESTINGBOT_KEY environment variable`.
- IMPORTANT: env.ts calls `process.loadEnvFile('.env')`, which fills in any variable not already set. Record 30.2
  BEFORE TestingBot keys are added to `.env` (30.4), or move `.env` aside for this run; otherwise `nokeys` will not
  fail. (On 2026-12-09 `.env` held no MW_* or provider keys.)

## TODO(verify)

- Both terminal blocks are placeholders: replace with the real output (how Mobilewright prints a config-load error,
  and whether it is wrapped, is unknown).
- Confirm `--list` does not try to allocate a device before the config error (it should not: the error is thrown while
  loading the config).


## Recorded 2026-12-10

- Recorded: `nokeys` uses `TESTINGBOT_KEY= TESTINGBOT_SECRET=` (empty values) because .env now holds real keys and loadEnvFile only fills unset variables; shown without them. Both runs show the real Node error with source line.
