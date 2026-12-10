# 29.6 notes for the recording lane

- Type: demo. Opener (3 scenes, about 75 s) + IDE segment `29-06-code`, file `upload.yml` shown as pr.yml: the last
  step of `android-smoke` (loads to exactly the same data as the real step; checked with Ruby).
- Two MANUAL captures: `gh_artifacts` (run summary, Artifacts section) and `download` (`gh run download` +
  `npx mobilewright show-report <folder>/mobilewright-report`, then the report in the browser, label REPORT).

## TODO(verify)

- BLOCKER: needs real pr.yml runs on GitHub. Ideally capture a run with one failing test, so the report shows a
  screenshot.
- The zip's layout: upload-artifact keeps paths relative to their common parent, so the artifact should hold
  `mobilewright-report/` and `test-results/` at the top. Confirm, and fix the show-report path in narration and
  terminal if not.
- `gh run download` flags (-n NAME, -D DIR): confirm against the installed gh version.
