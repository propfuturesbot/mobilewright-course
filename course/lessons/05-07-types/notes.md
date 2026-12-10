# 05.7 notes for the recording lane

- **Run:** `cd course/lessons/05-07-types && npx tsx types.ts`
- **No phones.** `"phones": []`, no recordings, no stills. The IDE gets the full width.
- **Terminal output is real**: captured on 2026-12-09 with `npx tsx` (tsx fetched by npx) from this folder; file paths in
  stack traces shortened to the file name. Re-run the command to refresh it if the code changes.
- The file is included by the repo's `tsconfig.json` (`course/lessons`), and `npm run typecheck` passes with it.
- `npm run lint:lessons` reports "missing script.md" for this folder, as it already does for 01-01 (the kit format has
  no script.md). Not changed here.
- **Deliberate failure:** The `edit` step changes `priceOf(latte, 'Large')` to `priceOf(latte, 'Huge')`. `npx tsc --noEmit types.ts` then prints `types.ts(13,28): error TS2345: Argument of type '"Huge"' is not assignable to parameter of type 'Size'.` and `npx tsx types.ts` prints `NaN`. The pass run shows `npx tsc --noEmit types.ts` (no output) then `npx tsx types.ts` (`5`). The long tsc line is wrapped onto two terminal lines in spec.json.
- CodeWalk cannot draw a red squiggle; the `break` step's mark note says "red squiggle here". If the IDE scene gains a squiggle style, use it on line 13 `'Huge'`.

## TODO(verify)

- None for facts. Plain TypeScript, outputs captured from real runs.
