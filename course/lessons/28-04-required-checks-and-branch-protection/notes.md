# 28.4 notes for the recording lane

- Type: demo. Opener (about 70 s) + IDE segment `28-04-code`, file `BRANCH-PROTECTION.md` (markdown), no phones.
  Branch protection is a GitHub setting, not a file: the lecture shows three MANUAL screenshots as GITHUB windows.
- MANUAL stills (recordings.github_rule / github_checks / github_blocked): `28-04/github-branch-rule.png`,
  `28-04/github-required-checks.png`, `28-04/github-merge-blocked.png`.
- Facts: GitHub's classic branch-protection labels ("Require a pull request before merging", "Require approvals",
  "Dismiss stale pull request approvals when new commits are pushed", "Require status checks to pass before merging",
  "Require branches to be up to date before merging", "Do not allow bypassing the above settings"). Required check
  names are the job ids in pr.yml (no `name:` keys): rules, android-smoke, ios-smoke. docs/CI.md says the same three.

## TODO(verify)

- BLOCKER: the repo has never run on GitHub. Push it to a test repository, run pr.yml once, then take the screenshots.
- Check the labels against GitHub's UI on the day (GitHub renames settings now and then; rulesets are the newer form).
  If the labels differ, update BRANCH-PROTECTION.md and the narration to match the screenshots exactly.
- Check how the required-check names appear in the search box (job id alone, or with the workflow name).

## Recorded 2026-12-10

- The owner turned on classic branch protection for main exactly per BRANCH-PROTECTION.md (no rulesets). Stills
  from the rule page (labels match the checklist; required checks show as job ids: rules, android-smoke,
  ios-smoke) and PR #3: "Review required", "All checks have passed", "out-of-date with the base branch",
  "Merging is blocked", merge button disabled. Account name blurred. The `blocked` narration now uses PR #3
  (green checks, blocked for lack of an approval) and explains that the author cannot approve their own PR.
