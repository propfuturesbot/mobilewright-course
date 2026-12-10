# 27.1 notes for the recording lane

- Type: demo. Opener (about 75 s) + IDE segment `27-01-code`, file `CONVENTIONS.md`, no phones.
- The `agent` recording is a real Claude Code session (`"cmd": "AGENT"`, `platforms: []`: terminal only, no phone).
  The prompt is in `recordings.agent.prompt`; the `prompt` step shows it as terminal text.
- `CONVENTIONS.md` in this folder is the writer's expected version, checked line by line against the repo on 2026-12-09.
  The agent's run overwrites it. That is intended: the IDE then shows what the agent really wrote.
- Facts: order.spec.ts line 1 import, 3 describe, 33 'taking the last one out removes the line', 34-38 arrange/act/
  assert with blank lines, 38 'Your cart is empty'; menu.spec.ts 8 the @smoke test; settings.spec.ts 35-36 the dialog
  comment and `dialog.message`.

## TODO(verify)

- After recording, compare the agent's real `CONVENTIONS.md` with the narration of every `type` / `explain` step. Every
  `marks[].text` must still be an exact substring of its line, and `focus` / `showLines` must still fit the file.
  If the agent's file differs, adjust the steps (or the narration) to what it wrote. Never promise output it did not give.
- Replace `terminal.agent` with the session's real tool calls (the lane does this from the stream).


## Recorded 2026-12-10

- AGENT real (8 turns, 35 s). CONVENTIONS.md: 9 numbered rules with file:line; steps re-authored as reveals; check_one uses order.spec.ts:33-38.
