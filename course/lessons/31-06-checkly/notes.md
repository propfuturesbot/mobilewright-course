# 31.6 notes for the recording lane

- Type: demo. Opener (~75 s) + IDE segment `31-06-code`, file `checkly.ts.txt` shown as `checkly.ts`: a recipe of
  four parts, not a repo file (the narration says so). The repo is never changed by this lecture.
- Facts: docs/REPORTING.md says Checkly's `@checkly/playwright-reporter` is listed in Mobilewright's docs as an
  integration and is not wired into this repo; add it behind an env var like Allure. `env.ts` `reporting` block is
  quoted with the new `checkly` line added.
- Run `checkly`: MANUAL (BLOCKER: needs a Checkly account), in a scratch copy of the repo only.

## TODO(verify)

- The reporter's package name, whether it needs options in the config tuple, and the exact environment variable
  names for its API key and account ID (narration says "its API key and its account ID"). Check Checkly's docs; if
  options are required, add them to part 3 of the file (keep lines <= 68).
- Whether it works with Mobilewright 1.0.1 at all. The `honest` step says "I ran it once, with a trial account". If
  that run doesn't happen, change `honest` to say it hasn't been run, and drop the `checkly` step and recording.
- What Checkly actually shows for a Playwright-reporter run (the `checkly` narration: "the test session, both phones,
  status and timings").

## Recorded 2026-12-10

- Real run in a scratch copy (deleted): @checkly/playwright-reporter 1.15.0 installs next to Mobilewright 1.0.1;
  `['@checkly/playwright-reporter']` needs no options; keys CHECKLY_API_KEY / CHECKLY_ACCOUNT_ID from the environment.
  2 passed; it prints a summary table and "Test Session: <link>". Still = session page, account header cropped.
  `honest` and `checkly` narration rewritten to what happened.
