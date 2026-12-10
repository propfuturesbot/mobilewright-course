# 29.7 notes for the recording lane

- Type: demo. Opener (4 scenes, about 100 s) + IDE segment `29-07-code`, file `nightly.yml`: lines 3-66 of
  .github/workflows/nightly.yml with the `android-regression` job replaced by one comment (29.9) and
  `merge-reports` left out (29.10). The boot step is re-wrapped as in 29.5. Otherwise the same data (Ruby check).
- The real file's header comment says "merged into one HTML report and one Allure report", but nightly.yml has no
  Allure step. The excerpt leaves that comment out. Tell the owner (either add an Allure step or fix the comment).
- Runs: `list_ios` is REAL, terminal only (`--list` uses no phone). `gh_dispatch` is MANUAL.

## TODO(verify)

- `who_told`: "GitHub notifies the person who last changed the cron line" (GitHub's documented behaviour for
  scheduled workflows). Re-check GitHub's docs on recording day.
- `why_cron` mentions local times for 02:00 UTC (evening in California, morning in India): fine in winter and summer,
  but re-read it if the recording date changes.
- `list_ios` total (31 tests in 9 files) is a placeholder: the lane writes the real list.
- BLOCKER for `gh_dispatch`: the repo must be on GitHub, and nightly.yml must be on the default branch for the
  Run workflow button to appear.

## Recorded 2026-12-10

- list_ios real: 32 tests in 8 files (terminal cut, Total line appended). Still = Run workflow menu on main (nothing started); owner name and avatar blurred.
