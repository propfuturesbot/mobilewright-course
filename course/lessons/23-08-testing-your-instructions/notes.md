# 23.8 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment `23-08-code` showing an excerpt of
  `.claude/skills/write-test/SKILL.md` (`write-test-finish.md.txt`: the real front matter, re-wrapped, the title,
  and step 6 word for word; line 10 is a comment standing for steps 1-5, which are not shown).
- The experiment: the same task twice, in two fresh copies of the repo. The `before` copy is the repo as it is;
  the `after` copy has ONE line of the write-test skill changed (`repo_edit`). The edit is never made in the real
  repo (`.claude/` is not changed by this course's writers).

## Setup (the lane)

```bash
REPO="$PWD"
for side in before after; do
  DIR="$REPO/../mw-scratch/23-08-$side"
  rm -rf "$DIR" && mkdir -p "$DIR"
  rsync -a --exclude .git --exclude node_modules --exclude test-results --exclude mobilewright-report \
        --exclude 'demo-app/node_modules' --exclude 'demo-app/android' --exclude 'demo-app/ios' "$REPO/" "$DIR/"
  ln -s "$REPO/node_modules" "$DIR/node_modules"
done
# after only: the tightened sentence, as ONE line (the IDE shows it wrapped)
python3 - "$REPO/../mw-scratch/23-08-after/.claude/skills/write-test/SKILL.md" <<'EOF'
import sys; p = sys.argv[1]; s = open(p).read()
old = "- Update `automated-by` in the scenario file."
new = "- Update the scenario file in three places: its row in the table at the top, `Automated by`, and `Status`."
assert old in s; open(p, "w").write(s.replace(old, new))
EOF
# Each copy gets its OWN fresh git repo and a baseline commit (the course repo has no commits yet, so
# git worktree is not possible), so `git diff` shows only the agent's changes. Never the course repo's .git.
for side in before after; do
  DIR="$REPO/../mw-scratch/23-08-$side"
  git -C "$DIR" init -q && git -C "$DIR" add -A
  git -C "$DIR" -c user.name=scratch -c user.email=scratch@localhost commit -qm baseline
done
```

- The skill edit is applied BEFORE the baseline commit, so the `after` diff does not show it.
- `before` and `after` are AGENT sessions with `cwd` = their copy (needs the `cwd` support described in 23.1's
  notes). No Mobile MCP in `allowedTools`: the session runs `mobilewright test`, and a Mobile MCP daemon left
  running blocks device allocation (see `record.py`). Record Android. Both phones must be running: the skill runs
  the test 3 times on each.
- `before-diff` / `after-diff`: `git diff -U0 docs/scenarios/sign-in.md` in each copy, terminal only.
- `pass`: the `after` copy's new test on both phones. The `-g "any letter case"` assumes the test is named after
  the scenario title ("The email is accepted in any letter case and with spaces around it"). TODO(verify): change
  the grep to the real test name.
- **Clean agent sessions.** Run every `claude -p` session for this lecture with the same model and flags, and
  with no user-level instructions, hooks or memory servers loaded (the owner's `~/.claude/CLAUDE.md` and its
  startup hook would otherwise leak into the session). For example a clean `CLAUDE_CONFIG_DIR` that holds only
  the login, or `--setting-sources project`. TODO(verify) which of the two the lane uses, and note it here.
- Delete both copies afterwards (`rm -rf ../mw-scratch/23-08-before ../mw-scratch/23-08-after`).

## TODO(verify)

- The whole lecture's point depends on what the `before` session does with the catalog. The narration predicts it
  updates `Automated by` (and the scenario's `Status`) but not the summary table at the top of
  `docs/scenarios/sign-in.md`. If the real `before` session updates all three places, keep the experiment but
  change `diff_before` / `gap`: say it got it right, and that the sentence still names only one place, so we make
  it say all three (a passing run doesn't prove the wording). If the agent drifts somewhere else (tag, test data,
  a literal email, the test's file), use THAT as the gap instead and change `fix` / `repo_edit` to the sentence
  that allowed it. Never claim a drift the diff doesn't show.
- `before` / `after` narration: rewrite from the real sessions (files read, where the test went, the runs).
- The SIGN-009 test needs the email in another letter case with spaces around it; CLAUDE.md says "No literals"
  for accounts. Read how the agent solved that (e.g. built from `users.standard.email`); worth one sentence if it
  is interesting.

## Recorded 2026-12-10

- The prediction did NOT hold: the `before` agent (16 turns, 95 s, $0.34) updated all three places (table row,
  Automated by, Status) with the old one-place line. `after` (16 turns, 111 s, $0.43) did the same, plus a
  Status caveat (capitals, not mixed case). Narration re-authored honestly: the edit removes a guess; it does not
  fix an observed failure. Diff terminals hand-compacted from the real `git diff -U0` (long table rows elided).
- `pass` grep fixed to "letter case and spaces" (the real name: "the email ignores letter case and spaces around
  it"); 2 passed.
