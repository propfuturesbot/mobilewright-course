# 32.4 notes for the recording lane

- Type: demo. Opener (~70 s) + IDE segment `32-04-code`, file `ai-triage.yml` (yaml, `phones: []`).
- The file is `.github/workflows/ai-triage.yml` with three display changes so every line fits 68 characters:
  the header comment re-wrapped; the job `if:` written as a `>-` folded scalar over two lines (same expression);
  the PR number written `${{github.event...number}}` without inner spaces; and `claude_args` as a `>-` folded scalar
  (YAML joins those lines with spaces, so this display copy has spaces after two commas in the tool list; the real
  file has one line). The narration says "wrapped three long lines".
- Facts: `workflow_run` on `['Pull request']` completed; GitHub runs `workflow_run` workflows from the default
  branch's copy of the file; permissions contents read / pull-requests write / actions read; `timeout-minutes: 15`;
  `download-artifact` with `run-id` of the failed run; `anthropics/claude-code-action@v1`; allowed tools
  Read, Grep, Glob, `gh pr comment/view/diff`.

## TODO(verify)

- BLOCKER: the repo has never run on GitHub (docs/CI.md). Steps `honest`, `gh_runs` and `gh_comment` describe a push
  to a test repository with a broken @smoke test. If that can't be done, delete those three steps and the two
  MANUAL recordings, and end with: "this workflow hasn't run on GitHub yet; push the repo and try it in your fork".
- That `gh` inside `claude-code-action` is authenticated to comment (the action's GitHub token). If the comment step
  fails, the fix belongs in the workflow, not in the narration.
- `gh_comment` claims "this time it had the diff, so it could see that nothing in the app had changed": check
  against the real comment text.
- Whether `pull_requests[0]` is empty for pull requests from forks with `workflow_run` (it is for forks in GitHub's
  docs); if so, mention it in 32.6 or here.

## Recorded 2026-12-10

- No ANTHROPIC_API_KEY secret. Real behaviour shown: 26 triage runs that day; skipped ones followed green/push runs, 'success' ones (e.g. 48579247872) followed failed PR runs and skipped every step in ~5 s. Stills github-actions.png (actor column blurred) + github-triage-job.png; no comment still. A real diagnosis comment needs the key.

## Re-recorded 2026-12-10 (with ANTHROPIC_API_KEY)

- Throwaway PR #4 (ItemScreen size test ID -> `item-size-<size>-btn`): pr.yml red on both smoke jobs. First triage
  run failed: "Could not fetch an OIDC token" (claude-code-action needs a token: main's 7ac492e passes
  `github_token: ${{ secrets.GITHUB_TOKEN }}` and sets GH_TOKEN). After the fix, re-run -> triage succeeded:
  7 turns, 24 s, $0.21, correct diagnosis (test bug, revert line 13). Still github-comment.png. PR #4 closed
  unmerged, branch deleted.
