# 25.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment `25-02-code`: the real session, then the test it added.
- `order.spec.ts.txt` is the writer's **placeholder** for the agent's change to `tests/cart/order.spec.ts`: the file's
  real import line (wrapped Prettier-style; one line of 70 characters in the real file), a comment standing for the
  six existing tests, and the predicted new test. After recording, replace the test with the agent's real one
  (from `git -C ../mw-scratch/25 diff tests/cart/order.spec.ts`), re-wrapped Prettier-style to 68 characters if needed.
- AGENT `agent`: Android recorded (it may read the screen with Mobile MCP; it must not run `mobilewright test`, the
  prompt says stop after `npm run check`). `writes` is checked inside the scratch copy.
- Run `check`: `npm run check` in the scratch copy, terminal only. The lesson checker inside it runs over the
  scratch copy's `course/lessons` (a snapshot of the repo), so it does not depend on other writers' current work.
- Facts used: ORD-007's Status line names `CartScreen.clearAnd('accept')`; `answerDialog` (in
  `src/utils/dialogs.ts`) starts waiting before the tap; `docs/VERIFIED.md` known issue 1 (Android alert title is
  empty); `tests/cart/order.spec.ts` already carries the "Assert the message, not the title" comment twice.

## The section-25 scratch copy (set up once, before 25.2; used by 25.2 to 25.7 in order)

Every agent session in section 25 changes the framework itself (`tests/`, `src/`, `docs/scenarios/`), exactly as it
would at work. None of that may land in the course repo, so all of it happens in ONE scratch copy that lives
from 25.2 to 25.7 and is then deleted. Record 25.2, 25.3, 25.4, 25.5, 25.6, 25.7 in that order, without resetting it.

The course repo has no commits yet (2026-12-09), so `git worktree` is not possible. The scratch copy is a plain
copy with its OWN fresh git repository (so `git diff` shows exactly what the agents changed); nothing is ever
committed in the course repo.

```bash
REPO="$PWD"; WT="$REPO/../mw-scratch/25"
rm -rf "$WT" && mkdir -p "$WT"
rsync -a --exclude .git --exclude node_modules --exclude test-results --exclude mobilewright-report \
      --exclude 'demo-app/node_modules' --exclude 'demo-app/android' --exclude 'demo-app/ios' "$REPO/" "$WT/"
ln -s "$REPO/node_modules" "$WT/node_modules"          # apps/ and .env come along with rsync
# The two scenarios chosen in lecture 24.7 go into the scratch catalog (rows + entries):
python3 - "$WT/docs/scenarios/ordering.md" \
  "$REPO/course/lessons/25-03-when-the-framework-is-missing-a-piece/ORD-014.md" \
  "$REPO/course/lessons/25-06-when-the-test-fails-because-the-app-is-wrong/ORD-015.md" <<'EOF'
import sys
cat, *adds = sys.argv[1:]
s = open(cat).read()
for a in adds:
    row, entry = open(a).read().split("\n---\n")
    last = [l for l in s.split("\n") if l.startswith("| ORD-")][-1]
    s = s.replace(last + "\n", last + "\n" + row.strip().split("\n")[-1] + "\n", 1)
    s = s.rstrip("\n") + "\n\n" + entry.strip() + "\n"
open(cat, "w").write(s)
EOF
# The scratch copy's own baseline commit (its own .git, not the course repo's), so `git diff` later shows
# only the agents' work. Deleted with the copy.
git -C "$WT" init -q && git -C "$WT" add -A
git -C "$WT" -c user.name=scratch -c user.email=scratch@localhost commit -qm "scratch baseline + ORD-014/015"
```

- Every AGENT and run entry in section 25 has `"cwd": "../mw-scratch/25"` (see 23.1's notes for the two small `record.py`
  additions: `cwd`, and `collect` to copy files out of the scratch copy).
- Sessions that RUN tests (25.4, 25.6, 25.7) get no Mobile MCP in `allowedTools`: a Mobile MCP daemon left running
  blocks device allocation (`record.py`). Both phones must be online for them.
- After 25.7: `rm -rf ../mw-scratch/25`.
- **Clean agent sessions.** Run every `claude -p` session for this lecture with the same model and flags, and
  with no user-level instructions, hooks or memory servers loaded (the owner's `~/.claude/CLAUDE.md` and its
  startup hook would otherwise leak into the session). For example a clean `CLAUDE_CONFIG_DIR` that holds only
  the login, or `--setting-sources project`. TODO(verify) which of the two the lane uses, and note it here.

## TODO(verify)

- Rewrite `agent`, `head_type` ... `reuse` from the real session and diff: which files it read, the test's name,
  tag, fixtures, assertions. If it asserted the dialog's TITLE, the Android run in 25.4 will fail on it: keep that,
  it's the story of 25.4 (and change step `title` here to "notice it checks the title; hold that thought").
- `reuse` has a bracketed placeholder for the real time and cost.


## Recorded 2026-12-10

- Recorded in git worktree ../mw-scratch/25 (branch lane/section-25, nothing committed; ORD-014/015 appended to its catalog and STAGED with `git add` so the agents' `git diff` shows only their work; course/ hidden there with skip-worktree except course/tools). Clean session (--setting-sources project --strict-mcp-config). AGENT 16 turns, 33 s, $0.34: the test is the predicted one, with the comment citing docs/VERIFIED.md issue 1 and `.toHaveText` on its own line; it updated Automated by + Status (not the summary row). order.spec.ts.txt replaced with the real test.
