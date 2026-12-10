# 33.2 notes for the recording lane

Two IDE segments: `33-02-code` (the real explore-app session, then the catalog it wrote) and `33-02b-code` (the
settings screen object: no framework change needed; remember + outro).

- AGENT `agent`: `/explore-app` on Settings, Android recorded, writes `settings.md` and `report.md` into this folder
  (never into `docs/scenarios/`). Pattern from 24-02. **Delete my draft `settings.md` before the run.** The agent
  opens the sign-out dialog and must cancel it (prompt says so); if it signs out, the app ends on the sign-in screen,
  which is fine for the next lecture.
- `settings.md` (the draft) is in the README format but with titles shortened so table rows fit 68 characters; it
  shows the summary table and SET-003 in full. SET-001/002/004/005/006 map to the five tests in
  `tests/settings/settings.spec.ts`; 003/007/008 are real gaps (Save disabled when `!draft.trim() || draft.trim() ===
  name` in SettingsScreen.tsx; `settings-help`; `settings-version` "Brew Stop 1.0.0").
- `settings.screen.ts.txt`: lines 1-15 of `src/screens/settings.screen.ts` plus a first comment line. All lines
  already <= 68.

## TODO(verify)

- After recording, replace `settings.md` with the agent's file. Its table rows will likely be wider than 68: then
  keep the agent's file as `settings.md` for reference, put a 68-wide copy (same content, shortened layout) in a new
  `settings.md.txt`, and point `code_from` at it. Re-time `t_table`/`t_detail`, fix marks and the narration of
  `review_table` and `why_003` (IDs, count of scenarios, which are automated) to match what it really wrote.
- 33.3's prompt and 33.3's test comment refer to SET-003 as "Save waits for a new name". If the agent numbers it
  differently, update 33.3's prompt, test comment and narration (and 33.4's prompt) to the real ID.
- `agent` narration lists what it explores; match it to the recording.


## Recorded 2026-12-10

- AGENT real (38 turns, 226 s, $1.65), read notes.md and the git draft too (narrated). settings.md has 16 scenarios in wide tables (>68): kept as the agent wrote it; the IDE shows settings.md.txt (68-wide shortened copy; npm run check needs it). It found a real app bug: switches reset after leaving Settings (local useState in SettingsScreen.tsx), SET-010 Blocked; SET-016 a product question.
