# 24.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE specs `24-02-code` (reads `.claude/skills/explore-app/SKILL.md`,
  then the real agent session) and `24-02b-code` (the agent's `report.md`, remember, outro).
- `SKILL.md.txt`: the real skill, re-wrapped with `../23-02-claude-md-the-projects-handbook/softwrap.py`.
- AGENT `agent`: runs in the real repo (it only writes into this lesson folder). Android recorded. The lane clears
  the app and launches it, so the agent starts on the sign-in form with the welcome banner; it should use the
  deep link `brewstop://login?as=demo` (skill step 3 names `mobile_open_url`).
- It writes `menu.md` and `report.md` in this folder. The two files here now are **placeholders** written by the
  script writer from the app's real behaviour (read in `demo-app/src/screens/MenuScreen.tsx` and `App.tsx`); the
  session overwrites them. After recording:
  `python3 ../23-02-claude-md-the-projects-handbook/softwrap.py report.md report.md.txt` (and for 24.3,
  `menu.md` -> `../24-03-from-exploration-to-scenarios/menu.md.txt`).
- The placeholder report's "bug or choice" is TRUE behaviour of the app (MenuScreen keeps search and filter in its
  own state; opening a drink unmounts it, so going back starts over and shows the loading spinner again). Use it in
  the narration only if the real agent finds it.
- **Clean agent sessions.** Run every `claude -p` session for this lecture with the same model and flags, and
  with no user-level instructions, hooks or memory servers loaded (the owner's `~/.claude/CLAUDE.md` and its
  startup hook would otherwise leak into the session). For example a clean `CLAUDE_CONFIG_DIR` that holds only
  the login, or `--setting-sources project`. TODO(verify) which of the two the lane uses, and note it here.

## TODO(verify)

- Rewrite step `agent` from the real session: which tools it called, what it tried, how long it took.
- Rewrite `24-02b-code` from the real `report.md`: counts, bugs, missing test IDs, recommendations, and the
  focus line numbers. If the agent found no bug, drop step `bug`'s claim and say so plainly.
- The turns / time / cost line in the agent's terminal comes from the real stream.

## Recorded 2026-12-10

- Clean session: record.py now adds `--setting-sources project --strict-mcp-config` (no personal MCP servers or
  hooks; the user-level CLAUDE.md text is still read). The writer's placeholders (menu.md, report.md,
  report.md.txt) and notes.md/opener.md were moved out of this folder during the session.
- AGENT real: 60 turns, 388 s, $2.83. menu.md = 34 scenarios (498 lines); report.md: 3 probable bugs ("1 items"
  for one result, confirmed in MenuScreen.tsx line 71; search/filter reset after a drink; favourites lost on
  restart, favourites are App state), 4 missing test IDs, what to automate first. report.md.txt via softwrap.py;
  24-02b re-authored as reveals. 24.3 and 24.5 are still written against the old placeholder catalog: they need
  `menu.md.txt` regenerated from the real menu.md and their steps re-mapped (not done).
