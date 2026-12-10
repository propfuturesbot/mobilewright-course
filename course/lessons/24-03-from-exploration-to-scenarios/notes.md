# 24.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~65 s) + IDE segment `24-03-code` reading the menu catalog the agent wrote in
  24.2 (`"language": "markdown"`). No phones, no runs.
- `menu.md.txt` = `../24-02-the-explore-app-skill/menu.md` re-wrapped with
  `../23-02-claude-md-the-projects-handbook/softwrap.py` (table rows soft-wrapped, words unchanged).
- **The current file is the script writer's placeholder**, not the agent's output. After 24.2 is recorded,
  regenerate `menu.md.txt` from the real file and rewrite this lecture against it.

## TODO(verify)

- Every step refers to a placeholder scenario (MENU-001, -003, -007, -008, -009, -011, the priorities). After 24.2 is
  recorded, map each step to the real scenario of the same kind (functional / negative / edge / platform), fix the
  ids, the `focus` ranges and the `marks` (exact substrings), and the counts in `open` ("twelve", "six").
- If the real catalog has an empty type (for example no Platform scenario), say so in that step: it's the lesson
  of the lecture ("an empty box is a gap").
- The placeholder's facts are the app's real behaviour (checked in `demo-app/src/screens/MenuScreen.tsx`,
  `demo-app/App.tsx`, `demo-app/src/data.ts`): search ignores case and surrounding spaces; latte + Tea = Matcha Latte
  and Turmeric Latte; leaving a drink remounts the menu, so search and filter reset.

## Recorded 2026-12-10

- menu.md.txt regenerated with softwrap.py from 24.2's real menu.md (34 scenarios, 632 lines). Steps re-mapped:
  functional = MENU-018 (latte + Tea), negative = MENU-013 (the only negative one; narrated), edge = MENU-009 and
  MENU-012, platform = MENU-006 (2 platform scenarios), choice = MENU-026 (Blocked: product decision), priorities =
  2 P1s. The writer's placeholder is no longer used.
