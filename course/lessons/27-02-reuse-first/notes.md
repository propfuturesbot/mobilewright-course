# 27.2 notes for the recording lane

- Type: demo. Opener (about 70 s) + IDE segment `27-02-code`, file `REUSE.md`, no phones.
- The `agent` recording is a real Claude Code session (`"cmd": "AGENT"`, `platforms: []`: terminal only, no phone).
  The prompt is in `recordings.agent.prompt`; the `prompt` step shows it as terminal text.
- `REUSE.md` in this folder is the writer's expected version, checked line by line against the repo on 2026-12-09.
  The agent's run overwrites it. That is intended: the IDE then shows what the agent really wrote.
- Facts: ORD-007 in docs/scenarios/ordering.md ("Not automated. `CartScreen.clearAnd('accept')` already exists.").
  `OrderFlow.startWithCart` order.flow.ts:35; menu.ts:6 espresso, :9 butterCroissant; `clearAnd` cart.screen.ts:33;
  `emptyMessage` cart.screen.ts:8; `answerDialog` dialogs.ts:11; deep links sign the demo user in first
  (demo-app/App.tsx comment above `parseLink`).

## TODO(verify)

- After recording, compare the agent's real `REUSE.md` with the narration of every `type` / `explain` step. Every
  `marks[].text` must still be an exact substring of its line, and `focus` / `showLines` must still fit the file.
  If the agent's file differs, adjust the steps (or the narration) to what it wrote. Never promise output it did not give.
- Replace `terminal.agent` with the session's real tool calls (the lane does this from the stream).


## Recorded 2026-12-10

- AGENT real (20 turns, 43 s). REUSE.md: nothing missing in the framework; one gap (scenario expects the title; Android title is empty).
