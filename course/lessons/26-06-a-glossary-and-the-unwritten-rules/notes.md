# 26.6 notes for the recording lane

- Type: demo. Opener (about 70 s) + IDE segment `26-06-code`, file `maps/GLOSSARY.md`, no phones.
- The `agent` recording is a real Claude Code session (`"cmd": "AGENT"`, `platforms: []`: terminal only, no phone).
  The prompt is in `recordings.agent.prompt`; the `prompt` step shows it as terminal text.
- `maps/GLOSSARY.md` in this folder is the writer's expected version, checked line by line against the repo on 2026-12-09.
  The agent's run overwrites it. That is intended: the IDE then shows what the agent really wrote.
- Facts: `<verb>And(answer)` methods: `CartScreen.placeOrderAnd`, `CartScreen.clearAnd`, `SettingsScreen.signOutAnd`.
  Dialog message, not title, with the same comment: `tests/cart/order.spec.ts:16-18`, `tests/settings/settings.spec.ts:35-36`.
  The reason is in docs/VERIFIED.md (known issue 1), but no rules doc (CLAUDE.md, BEST-PRACTICES.md) states it.

## TODO(verify)

- After recording, compare the agent's real `maps/GLOSSARY.md` with the narration of every `type` / `explain` step. Every
  `marks[].text` must still be an exact substring of its line, and `focus` / `showLines` must still fit the file.
  If the agent's file differs, adjust the steps (or the narration) to what it wrote. Never promise output it did not give.
- Replace `terminal.agent` with the session's real tool calls (the lane does this from the stream).
- The `why_unwritten` narration names the two dialog customs. If the agent finds different unwritten rules, narrate the
  ones it found; check each against its file first.


## Recorded 2026-12-10

- AGENT real (23 turns, 133 s, $1.41). GLOSSARY.md is 338 lines (glossary + 16 unwritten rules); the video walks selected sections only. It found docs/BEST-PRACTICES.md still shows `expect(dialog.title)` as the good example.
