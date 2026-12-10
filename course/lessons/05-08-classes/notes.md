# 05.8 notes for the recording lane

- **Run:** `cd course/lessons/05-08-classes && npx tsx cart.ts`
- **No phones.** `"phones": []`, no recordings, no stills. The IDE gets the full width.
- **Terminal output is real**: captured on 2026-12-09 with `npx tsx` (tsx fetched by npx) from this folder; file paths in
  stack traces shortened to the file name. Re-run the command to refresh it if the code changes.
- The file is included by the repo's `tsconfig.json` (`course/lessons`), and `npm run typecheck` passes with it.
- `npm run lint:lessons` reports "missing script.md" for this folder, as it already does for 01-01 (the kit format has
  no script.md). Not changed here.
- **Deliberate failure:** The `edit` step removes `new` from `new Cart('Demo')`. The edited copy fails with `TypeError: Class constructor Cart cannot be invoked without 'new'` at line 23. The `bridge` method step (peek at `LoginScreen` from docs/ARCHITECTURE.md) is placed before the break so the file on screen is still correct.

## TODO(verify)

- None for facts. Plain TypeScript, outputs captured from real runs.
