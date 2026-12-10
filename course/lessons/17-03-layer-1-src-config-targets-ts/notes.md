# 17.3 notes for the recording lane

- Type: demo (framework walk). Opener (`opener.md`, ~80 s) + IDE segment (`video/lectures/17-03-code/spec.json`).
  No phones: nothing runs on a device.
- Code shown: `targets.ts.txt` here is an EXCERPT of `src/config/targets.ts` (162 lines), re-wrapped to <= 68
  characters. Left out, each marked with an "(excerpt: ...)" comment: the `Use` and `Project` types, `load()`'s
  body and `realDeviceProjects()`, and the saucelabs, mobilenext, browserstack and testmu cases. Everything that is
  shown was checked token-for-token against the real file (AST leaves identical once the left-out parts are removed).
  The narration says it is an excerpt in the `open` step.
- `load()` is called at line 69 of the excerpt but its body is not shown; the narration describes it from the real
  file ("Loads a provider's package only when that provider is chosen").
- Who calls `resolveTarget()`: only `mobilewright.config.ts` (driver, projects, `expect.timeout`, `actionTimeout`,
  `workers`, `fullyParallel: target.workers > 1`).
- Rules named: C1 (`need()` reads process.env, allowed inside src/config) and T1 (tests import only from
  src/fixtures).
- Section 30 is "Cloud providers" (COURSE.md).
- Runs (terminal only, no device; both only list tests):
  - `list`: `npx mobilewright test tests/auth/login.spec.ts --list`. Expected: 4 tests x 2 projects = 8.
  - `cloud`: `MW_TARGET=testingbot TESTINGBOT_KEY= npx mobilewright test --list`, expected to FAIL at config load
    with `need()`'s message. The empty `TESTINGBOT_KEY=` makes it fail even if the lane's `.env` has a key
    (loadEnvFile does not override a variable that is already set, even to empty).

## TODO(verify)

- `list` output: exact format of Mobilewright 1.0.1's `--list` (line:column numbers, how long titles are shown,
  project order). The placeholder uses tests/auth/login.spec.ts's real line numbers (4, 10, 17, 23) and shortens
  two titles with "..."; replace with the real lines.
- `cloud` output: exact error text and stack. Confirm that an empty `TESTINGBOT_KEY=` in the shell is not replaced
  by a value from `.env`; if it is, run it with the lane's `.env` temporarily moved aside instead.
