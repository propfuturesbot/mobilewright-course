# 32.6 notes

- Type: concept. Last lecture of section 32; leads into section 33.
- Facts from `.github/workflows/ai-triage.yml`: `timeout-minutes: 15`; allowed tools Read, Grep, Glob,
  `gh pr comment`, `gh pr view`, `gh pr diff`; permissions contents read, pull-requests write, actions read;
  every step skips when `ANTHROPIC_API_KEY` is empty; runs only on a failed pull-request run.
- The prompt-injection point (scene 5) is general security reasoning about agents reading PR-authored text; no
  numbers or product claims.

## TODO(verify)

- Cost: deliberately no number in the narration. If you want one, take the real `$` figure from the agent terminals
  of 32.3 and 32.5 (record.py prints it) and say "my local sessions cost about X"; never a CI figure that wasn't
  measured.
