# 18.8 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment `course/video/lectures/18-08-code/spec.json`, file `suite.sh`
  (`"language": "bash"`). Nothing is coded; the file holds the commands.
- Runs:
  - `smoke`: runs `npx mobilewright test ./tests --grep @smoke --workers=2` and is shown as
    `npm run test:smoke -- --workers=2` (identical: package.json `test:smoke` = `mobilewright test ./tests --grep @smoke`).
    Both phones recorded. Expected: 11 passed, 1 skipped (Tokyo is fixme on Android).
    The real cmd is the npx form so record.py keeps the result lines (it only parses `mobilewright test` output).
  - `full`: runs `npx mobilewright test ./tests --workers=2`, shown as `npm test -- --workers=2`, **terminal only**
    (`platforms: []`): the whole suite takes minutes and Android `screenrecord` stops at 170 s.
    Expected: 56 passed, 6 skipped (Android: 4 stores + 2 help fixme). If "the same drink in two sizes" fails on iOS
    (VERIFIED: failed once), the lane stops: re-run once; if it fails again, keep it and tell the writer, because the
    lecture's failure section can then use the real failure.
  - `report`: **MANUAL** after the full run: `npm run report`. Two screenshots: `18-08/report.png` (the test list, both
    projects, tags, durations) and `18-08/report-steps.png` (a cart test opened with its named steps, e.g.
    "Start with Espresso, Butter Croissant in the cart").
- The last command block (`--grep "two sizes" --project=ios --repeat-each=5 --retries=0`) is typed, **not run**.
- Facts: `viewTree: 'on-failure'` and `screenshot: 'only-on-failure'` in `mobilewright.config.ts`; reporters list + html
  + junit; local workers default 1 (`MW_WORKERS`); PR workflow runs `@smoke` (`.github/workflows/pr.yml`), nightly runs
  everything (`nightly.yml`).

- 2026-12-09: the first recording ran 74 tests, not 62, and failed: the filter `tests` is a regular expression over
  the whole path, so it also matched lesson folders such as `06-04-running-tests` and `22-06-the-write-tests-skill`
  (whose `greeting.spec.ts` failed). package.json now says `./tests` (docs/VERIFIED.md issue 13). The two iPhone cart
  failures in that run were the menu-scrolling problem (VERIFIED issue 12), fixed in `MenuScreen`.

## TODO(verify)

- Real totals for both runs, and the run time; trim both terminals to 8 lines.
- The report narration (filter by status and project, search by tag, steps with names) describes Playwright's HTML
  report; confirm the screenshots show those things in Mobilewright 1.0.1's report.
- Does `--workers=2` over the whole `tests` folder keep the phones side by side? The device pool allocates per test, so
  a second worker waits rather than sharing a phone; worst case the run is slower, not wrong.
