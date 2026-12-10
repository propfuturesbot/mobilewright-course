# 23.1 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~95 s) + two IDE specs: `23-01-code` (the copy WITHOUT the handbook) and
  `23-01b-code` (the copy WITH it, then the runs, remember and outro). Both show `tests/auth/unknown-email.spec.ts`.
- The two `.spec.ts.txt` files in this folder are **placeholders** written by the script writer (a prediction).
  Each AGENT session overwrites its file (`collect`). Then re-check every `type` / `explain` step, every `marks`
  text (must be an exact substring of its line) and the `say` lines against the real code. TODO(verify).

## The fair before/after (set up by the lane)

One prompt cannot tell an agent to ignore CLAUDE.md (Claude Code loads it before the prompt), so the experiment
compares two **copies of the repo** that differ only in the handbook. Same prompt, same model, same flags,
same `allowedTools`, back to back.

```bash
REPO="$PWD"                       # the course repo root
for side in without with; do
  DIR="$REPO/../mw-scratch/23-01-$side"
  rm -rf "$DIR" && mkdir -p "$DIR"
  # No .git: a deleted tracked CLAUDE.md would show in `git status` and could be read back with git show.
  # No course/: COURSE.md and the lessons quote the handbook's rules.
  rsync -a --exclude .git --exclude node_modules --exclude course --exclude test-results \
        --exclude mobilewright-report --exclude 'demo-app/node_modules' --exclude 'demo-app/android' \
        --exclude 'demo-app/ios' "$REPO/" "$DIR/"
  ln -s "$REPO/node_modules" "$DIR/node_modules"   # apps/ and .env are copied by rsync (untracked)
done
rm -rf "$REPO/../mw-scratch/23-01-without/CLAUDE.md" "$REPO/../mw-scratch/23-01-without/AGENTS.md" \
       "$REPO/../mw-scratch/23-01-without/.claude"
```

- The ONLY difference between the two folders: `CLAUDE.md`, `AGENTS.md` and `.claude/skills/` exist in `with`
  and not in `without`. Both keep `docs/` (BEST-PRACTICES.md also describes the rules: a real team without an
  agent handbook usually still has docs; if the `without` agent reads them and follows them, say so honestly
  in the narration). Both keep `.mcp.json`, `tools/` and `package.json`.
- `tsconfig.json` includes `course/lessons`, which is missing in the copies; `tsc` simply finds nothing there.
- Run `without` first, then `with`. Each session runs with `cwd` = its copy. The lane needs two small additions
  to `record.py` for this lecture (and for 23.8, 25.x): an optional `"cwd"` (run the command there instead of the
  repo root; `writes` is checked relative to it) and `"collect"` (after the session, copy each key, relative to
  `cwd`, to the value, relative to the repo). Copy the file byte for byte; if a line is over 68 characters,
  wrap it Prettier-style and note it here.
- `lint-without` and `lint-with` run `npm run lint:framework` inside each copy (terminal only). `lint-without`
  is expected to FAIL. The predicted lines in `terminal` are replaced by the real output.
- `pass` runs the `with` copy's test on both phones with `cwd` = that copy. App on the sign-in screen.
  If the `with` test fails on a phone, stop and tell the writer: the lecture's claim changes.
- The agent sessions do not need a phone (`platforms: []`, prompt says don't run it). If an agent uses Mobile MCP
  anyway, record Android and add a `videos` entry.
- **Clean agent sessions.** Run every `claude -p` session for this lecture with the same model and flags, and
  with no user-level instructions, hooks or memory servers loaded (the owner's `~/.claude/CLAUDE.md` and its
  startup hook would otherwise leak into the session). For example a clean `CLAUDE_CONFIG_DIR` that holds only
  the login, or `--setting-sources project`. TODO(verify) which of the two the lane uses, and note it here.
- Delete both copies after recording.

## TODO(verify)

- Everything the narration says the agents did (which files they read, what they wrote) is a prediction.
  Rewrite `agent` (both specs), `review`, `run_lint`, `score` from the real sessions.
- The `score` step has a bracketed placeholder for the real time and cost of both sessions (from each
  stream's `result` line: `duration_ms`, `total_cost_usd`). Never estimate.
- File count in the lint output (30 = 29 + the new test) and the violation lines come from the real run.

## Recorded 2026-12-10

- Copies set up as above (course/ excluded except course/tools; .env not copied). Clean sessions.
- The prediction did NOT hold: the `without` agent (19 turns, 32 s, $0.37) read the existing tests, screens, data,
  fixtures and CONTRIBUTING.md, imported from the fixtures, used `loginScreen.signIn(users.unknown)`, tagged it,
  and ran `npm run check`. `lint-without` passed (30 files). The `with` agent (15 turns, 40 s, $0.37) loaded the
  write-test skill first and wrote a near-identical test; lint clean; pass on both phones (2 passed).
- Both specs re-authored honestly: the code and the checker taught the conventions; the handbook's value is what
  code can't show (process). Remember points changed. The CourseSmith opener's scene 1 still pictures the
  rule-breaking PR as a typical first week (not changed); its scenes 3-4 only set up the experiment.
