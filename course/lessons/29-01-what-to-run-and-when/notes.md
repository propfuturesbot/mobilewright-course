# 29.1 notes for the recording lane

- Type: concept (CourseSmith only, 9 scenes, about 4-5 min). Opens section 29 ("Welcome to section 29").
- Facts used: pr.yml runs on `pull_request` and on `push` to `main` (rules -> android-smoke + ios-smoke);
  nightly.yml runs at `cron: '0 2 * * *'` (02:00 UTC) and by hand, Android sharded 3 ways, iOS in one job, one
  merged HTML report. Five workflow files in .github/workflows (docs/CI.md). "macOS minutes cost about ten times
  Linux minutes" is from docs/CI.md.
- Scene 4's label must say 02:00 UTC, not a local time.

## TODO(verify)

- Scene 7 says the repo has not run on GitHub yet. Once the repo is pushed and pr.yml/nightly.yml have run once,
  replace that sentence with "and you'll see real runs as we go".
- The macOS/Linux minute price ratio: check GitHub's current per-minute rates on recording day (docs/CI.md says
  "about ten times"). Do not put a dollar figure on screen.
