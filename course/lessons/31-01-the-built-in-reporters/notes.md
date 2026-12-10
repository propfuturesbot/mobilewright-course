# 31.1 notes for the recording lane

- Type: demo. Opener (`opener.md`, about 80 s, opens section 31) + IDE segment `31-01-code`.
- File on screen: `mobilewright.config.ts.txt`, shown as `mobilewright.config.ts`. It is lines 11-21 and the
  `reporter:` line of the real config, with lines 11 and 20 of the real file (the ternary and the Allure push) wrapped
  Prettier-style. A `.txt` so it is never type-checked on its own.
- Runs (no edits to any file):
  - `pass`: lesson 01-01 on both phones (record.py adds `--workers=2`). Start: sign-in screen.
  - `files`: terminal only; lists `mobilewright-report/` and `test-results/` and greps the `<testcase name=...` lines
    from `test-results/junit.xml` written by `pass`.
  - `blob`: terminal only; `MW_BLOB=1` run of 01-01 on Android, then `ls blob-report`.
- Facts used: reporters list and the `--reporter` replaces-the-list note (`mobilewright.config.ts`, docs/REPORTING.md);
  blob for sharded nightly jobs (`nightly.yml`, docs/CI.md).

## TODO(verify)

- `blob`: the narration says the terminal is "almost silent" with only the blob reporter. Check the real output and
  the zip's name in `blob-report/` (guess: `report-1.zip` or similar).
- `files`: the junit `testcase name` attribute (with or without the describe/project). Narration only says "a name
  and a time, one per test, per phone"; adjust if the file has one testcase per project in another shape.
- Afterwards `blob-report/` is left in the repo root (gitignored). Delete it so later runs aren't confused.
