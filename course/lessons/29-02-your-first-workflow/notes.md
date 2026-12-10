# 29.2 notes for the recording lane

- Type: demo. Opener (4 scenes, about 75 s) + IDE segment `29-02-code`, file `action.yml` (yaml) =
  `.github/actions/setup/action.yml`, with a path comment on line 1 and the description folded (`>-`) onto two
  lines. Checked: Ruby's YAML parser loads it to exactly the same data as the real file.
- No phones. No local runs. One MANUAL capture (`gh_setup`): the rules job's setup step on GitHub.
- 28.2 already walked pr.yml lines 1-26 (triggers, concurrency, the rules job). This lecture deliberately does not
  repeat them: it opens the shared action that every job calls.

## TODO(verify)

- BLOCKER for `gh_setup`: the repo has never run on GitHub (docs/CI.md). Push it, run pr.yml twice, then capture.
  The terminal block is a placeholder: replace with the real log lines.
- Narration claims for `why_node`: setup-node's npm cache is keyed on package-lock.json and restored on later runs.
  Confirm the "Cache restored" line appears on the second run.
