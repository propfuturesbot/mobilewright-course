# 26.5 notes for the recording lane

- Type: demo. Opener (about 70 s) + IDE segment `26-05-code`, file `maps/COVERAGE.md`, no phones.
- The `agent` recording is a real Claude Code session (`"cmd": "AGENT"`, `platforms: []`: terminal only, no phone).
  The prompt is in `recordings.agent.prompt`; the `prompt` step shows it as terminal text.
- `maps/COVERAGE.md` in this folder is the writer's expected version, checked line by line against the repo on 2026-12-09.
  The agent's run overwrites it. That is intended: the IDE then shows what the agent really wrote.
- The agent may run `npx mobilewright test tests --list` (allowed tool). It lists tests and runs none; it is part of the
  recorded session, so it runs on the lane like every other mobilewright command. Nothing else may run at the same time.
- Facts (counted 2026-12-09 from the spec files): 31 tests in 8 files; 6 `@smoke` (stores: only tokyo, by ternary);
  25 `@regression`. Android `test.fixme`: 4 store tests (`nearest-store.spec.ts:7`), 2 help tests
  (`help-webview.spec.ts:8`). Not automated: ORD-007/010/013 and SIGN-006/007 (P2), ORD-008/011/012 and SIGN-008/009
  (P3); SIGN-010 Won't automate. ORD-009: table says Automated, detail row "Automated by | — |".

## TODO(verify)

- After recording, compare the agent's real `maps/COVERAGE.md` with the narration of every `type` / `explain` step. Every
  `marks[].text` must still be an exact substring of its line, and `focus` / `showLines` must still fit the file.
  If the agent's file differs, adjust the steps (or the narration) to what it wrote. Never promise output it did not give.
- Replace `terminal.agent` with the session's real tool calls (the lane does this from the stream).
- TODO(verify): the `agent` terminal's "Total: 62 tests in 8 files" is a guess (31 x 2 projects). Use the real line.
- The narration says ORD-007 becomes the first test in 27.3. Keep that even if the agent orders the gaps differently.


## Recorded 2026-12-10

- Prompt and allowed command now use `./tests --list` (issue 13). AGENT real (18 turns, 54 s): it also asked for the list as JSON to read tags. 62 tests / 31 per phone, 6 smoke; ORD-007 first P2 gap.
