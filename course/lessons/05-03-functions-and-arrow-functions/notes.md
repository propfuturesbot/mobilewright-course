# 05.3 notes for the recording lane

- **Run:** `cd course/lessons/05-03-functions-and-arrow-functions && npx tsx functions.ts`
- **No phones.** `"phones": []`, no recordings, no stills. The IDE gets the full width.
- **Terminal output is real**: captured on 2026-12-09 with `npx tsx` (tsx fetched by npx) from this folder; file paths in
  stack traces shortened to the file name. Re-run the command to refresh it if the code changes.
- The file is included by the repo's `tsconfig.json` (`course/lessons`), and `npm run typecheck` passes with it.
- `npm run lint:lessons` reports "missing script.md" for this folder, as it already does for 01-01 (the kit format has
  no script.md). Not changed here.
- **Deliberate failure:** The `edit` step deletes `return` on line 3. The edited copy prints `undefined` twice, then `TypeError: Cannot read properties of undefined (reading 'toFixed')` from `money` on line 10.
- The `test` function in this file is our own pretend runner, not Mobilewright's; the narration says so.

## TODO(verify)

- None for facts. Plain TypeScript, outputs captured from real runs.
