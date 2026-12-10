# 26.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, about 75 s) + IDE segment `course/video/lectures/26-02-code/spec.json`, file
  `maps/LAYERS.md` (`"language": "markdown"`), no phones.
- The `agent` recording is a real Claude Code session (`"cmd": "AGENT"`, `platforms: []`: terminal only, no phone).
  The prompt is in `recordings.agent.prompt`; the `prompt` step shows it as terminal text.
- `maps/LAYERS.md` in this folder is the writer's expected version, checked line by line against the repo on 2026-12-09.
  The agent's run overwrites it. That is intended: the IDE then shows what the agent really wrote.
- Facts behind the expected map: imports from `grep -n "from '" src`, 2026-12-09. No upward import. `src/flows/*.ts`
  import `test` from `@mobilewright/test`; `base.screen.ts` imports `expect`. `menu.screen.ts` `favoriteRow` uses
  `getByLabel` (commented). `login.screen.ts` and `navigator.ts` find iOS system buttons with `getByRole`.
  `docs/ARCHITECTURE.md` "Layer 2: Utils" table lists platform.ts, dialogs.ts, deeplinks.ts; `navigator.ts` is missing.

## TODO(verify)

- After recording, compare the agent's real `maps/LAYERS.md` with the narration of every `type` / `explain` step. Every
  `marks[].text` must still be an exact substring of its line, and `focus` / `showLines` must still fit the file.
  If the agent's file differs, adjust the steps (or the narration) to what it wrote. Never promise output it did not give.
- Replace `terminal.agent` with the session's real tool calls (the lane does this from the stream).
- The `why_reality` narration names the navigator.ts finding. If the agent does not report it, change that sentence
  to "I checked one thing it didn't mention..." and keep the fact (it is true).


## Recorded 2026-12-10

- AGENT real (11 turns, 42 s). LAYERS.md rewritten by the agent (85 lines, a 7-row table and a reality check with two doc/code mismatches); steps re-authored as section reveals (explain) instead of typing. The agent also read this folder's notes.md and the previous LAYERS.md.
