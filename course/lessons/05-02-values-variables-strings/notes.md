# 05.2 notes for the recording lane

- **Run:** `cd course/lessons/05-02-values-variables-strings && npx tsx values.ts`
- **No phones.** `"phones": []`, no recordings, no stills. The IDE gets the full width.
- **Terminal output is real**: captured on 2026-12-09 with `npx tsx` (tsx fetched by npx) from this folder; file paths in
  stack traces shortened to the file name. Re-run the command to refresh it if the code changes.
- The file is included by the repo's `tsconfig.json` (`course/lessons`), and `npm run typecheck` passes with it.
- `npm run lint:lessons` reports "missing script.md" for this folder, as it already does for 01-01 (the kit format has
  no script.md). Not changed here.
- **Deliberate failure:** The `edit` step changes `let price = 4;` to `const price = 4;`. Running the edited copy prints the first line, then `TypeError: Assignment to constant variable.` at line 9.

## TODO(verify)

- None for facts. Plain TypeScript, outputs captured from real runs.
