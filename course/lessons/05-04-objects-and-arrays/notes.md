# 05.4 notes for the recording lane

- **Run:** `cd course/lessons/05-04-objects-and-arrays && npx tsx objects.ts`
- **No phones.** `"phones": []`, no recordings, no stills. The IDE gets the full width.
- **Terminal output is real**: captured on 2026-12-09 with `npx tsx` (tsx fetched by npx) from this folder; file paths in
  stack traces shortened to the file name. Re-run the command to refresh it if the code changes.
- The file is included by the repo's `tsconfig.json` (`course/lessons`), and `npm run typecheck` passes with it.
- `npm run lint:lessons` reports "missing script.md" for this folder, as it already does for 01-01 (the kit format has
  no script.md). Not changed here.
- **Deliberate failure:** The `edit` step renames `latitude` to `lat` in the destructuring (lines 16-17, one multi-line replace). It does not crash: line 17 prints `undefined -0.124`. The narration points ahead to 5.7 (the editor would underline it).
- `menu-filter-coffee/tea/bakery` are real test IDs; the app builds them with the same `.toLowerCase()` template (demo-app/src/screens/MenuScreen.tsx).

## TODO(verify)

- None for facts. Plain TypeScript, outputs captured from real runs.
