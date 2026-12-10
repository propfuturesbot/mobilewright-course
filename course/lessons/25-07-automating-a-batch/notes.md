# 25.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment `25-07-code`: the batch session, the catalog's summary
  table afterwards, `git diff --stat`, then my own run of the five new tests.
- Section-25 scratch copy `../mw-scratch/25`, AFTER 25.6 (the last one; delete the scratch copy after this lecture). Both phones
  online, no Mobile MCP.
- The batch: ORD-008, ORD-010, ORD-011, ORD-012, ORD-013, all "Not automated" in `docs/scenarios/ordering.md` on
  2026-12-09. ORD-013 signs out, so its test must sign in again through the form (CLAUDE.md allows the form in
  tests about signing in/out).
- `ordering-summary.md` is the writer's **placeholder** for the summary table at the end (the real file's title line
  and table; the "Feature folder" and prices lines are left out). Regenerate from the scratch copy's
  `docs/scenarios/ordering.md` after the session, then
  `python3 ../23-02-claude-md-the-projects-handbook/softwrap.py ordering-summary.md ordering-summary.md.txt`.
- The agent session is long (5 scenarios x 6 runs). Android is recorded for the whole session (`record_agent`
  allows 20 minutes; check it is enough). Speed it up heavily in the edit.
- Run `pass`: only the five new tests (`-g` assumes names = scenario titles in lower case), both phones; 10 tests
  keep the Android clip under `screenrecord`'s limit. The ORD-015 test is not included (it fails on purpose).
- Run `diffstat`: `git diff --stat` in the scratch copy (against the baseline commit from 25.2's setup).

## TODO(verify)

- Rewrite `agent`, `table`, `cost` from the real session and its `report.md`; real counts in `diffstat`.
- `cost` has a bracketed placeholder: the real time and cost of this batch and of 25.2, from the result lines.
- Fix the `-g` pattern to the real test names.

## Recorded 2026-12-10

- AGENT 47 turns, 786 s, $1.40: all five automated, 3/3 per phone; ORD-012 wobbled once on Android (a timeout
  waiting for the "Place order?" dialog in placeOrderAnd) and passed the next batch; it wrote that into the Status.
  ORD-010 waits for "Cart (2)" before leaving the item screen (VERIFIED issue 4). ordering-summary.md(.txt)
  regenerated from the worktree catalog. pass: 10 passed. diffstat: 3 files, 179+/24-. The `cost` step now uses
  the real numbers (25.2: 33 s, $0.34; batch: 786 s, $1.40).
