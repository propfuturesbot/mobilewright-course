# 29.10 notes for the recording lane

- Type: demo. Opener (3 scenes, about 75 s) + TWO IDE parts, joined in this order; only 29-10b has the outro:
  - `29-10-code`: file `blob.ts.txt` shown as mobilewright.config.ts: env.ts `reporting` + the reporter list from
    mobilewright.config.ts, re-wrapped (same code). Runs `blob1`, `blob2` are REAL, Android only:
    `MW_BLOB=1 npx mobilewright test tests/menu --project=android --shard=N/2`, each zip then copied to
    /tmp/mw-all-blob-reports (the cmd does it; `show` hides it). blob1 empties that folder first.
  - `29-10b-code`: file `merge-reports.yml` shown as nightly.yml: the `merge-reports` job, `run:` folded with `>-`
    (same data, Ruby check). Run `merge` is REAL (`npx mobilewright merge-reports --reporter html
    /tmp/mw-all-blob-reports`, shown as ./all-blob-reports); `show` is MANUAL (show-report screenshot), and its
    `what` says to delete /tmp/mw-all-blob-reports afterwards.
- Record in this order: blob1, blob2 (29-10-code), then merge, show (29-10b-code).
- COURSE.md Remember: "Passing --reporter on the command line replaces the reporters in your config" (docs/REPORTING.md
  says the same).

## TODO(verify)

- Blob runs print almost nothing (no `list` reporter when MW_BLOB=1). The narration says so; check, and adjust if the
  runner prints its own summary. The terminals are placeholders.
- The blob zip names differ per shard (so the second copy does not overwrite the first): check
  /tmp/mw-all-blob-reports holds two zips before `merge`.
- Where `merge-reports --reporter html` writes: the workflow uploads `mobilewright-report/`; confirm that folder
  appears in the repo root after `merge` (it is git-ignored).
- BLOCKER for the GitHub job: nightly.yml has never run.

## Recorded 2026-12-10

- Both zips were in /tmp/mw-all-blob-reports (report-android-<hash>-1.zip and -2.zip: names differ per shard).
- `merge-reports --reporter html` writes to **playwright-report/**, not mobilewright-report/, and `npx mobilewright
  show-report` then says "No report found at mobilewright-report". Fixed in merge-reports.yml (and nightly.yml) with
  `env: PLAYWRIGHT_HTML_OUTPUT_DIR: mobilewright-report` on the merge step; the `why_merge` narration explains it.
- `merge` terminal is the real output (folder shown as ./all-blob-reports). `show`: real show-report line; the
  REPORT still is a screenshot of the served report (6 menu tests from both shards, all passed).
- 29-10b rendered and 29-10 re-joined (opener + 29-10 + 29-10b).
