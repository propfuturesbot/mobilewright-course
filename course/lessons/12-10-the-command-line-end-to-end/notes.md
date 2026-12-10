# 12.10 notes for the recording lane

- Type: demo, no phones (`"phones": []`). Opener (`opener.md`, ~65 s) + IDE segment showing `commands.sh` (bash).
- `commands.sh` is a cheat sheet, not a script to execute. It is not a test file, so it does not need to pass.
- Four terminal-only runs (`platforms: []`), each followed by `echo $?`:
  `list` (`npx mobilewright test tests --grep @smoke --list`), `pass` (one lesson test on Android),
  `none` (`-g "no such test"`), `unknown` (`--ui`). Replace every terminal block with the real output; the
  "Total: 12 tests in 6 files" line is a guess.
- Every flag in `commands.sh` is in the option list of `mobilewright test` in node_modules/mobilewright/dist/cli.js
  (`-c`, `--reporter`, `-g`, `-G/--grep-invert`, `--project`, `--retries`, `--repeat-each`, `--fail-on-flaky-tests`,
  `--forbid-only`, `--max-failures`, `-x`, `--timeout`, `-j/--workers`, `--shard`, `--pass-with-no-tests`, `--list`).
  Exit codes: cli.js ends with `status === 'interrupted' ? 130 : status === 'passed' ? 0 : 1`.
- `tests/cart/order.spec.ts:22` is where "changing the quantity changes the total" starts (check again if that file
  changes). The nightly workflow shards Android with `--shard=N/3` (.github/workflows/nightly.yml).
- TODO(verify): that "no tests found" exits 1 without `--pass-with-no-tests` (Playwright behaviour; the narration
  depends on it) and the exact message.
- TODO(verify): the exact commander error for `--ui` (expected `error: unknown option '--ui'`).
