# 05.5 notes for the recording lane

- **Run:** `cd course/lessons/05-05-async-and-await && npx tsx async.ts`
- **No phones.** `"phones": []`, no recordings, no stills. The IDE gets the full width.
- **Terminal output is real**: captured on 2026-12-09 with `npx tsx` (tsx fetched by npx) from this folder; file paths in
  stack traces shortened to the file name. Re-run the command to refresh it if the code changes.
- The file is included by the repo's `tsconfig.json` (`course/lessons`), and `npm run typecheck` passes with it.
- `npm run lint:lessons` reports "missing script.md" for this folder, as it already does for 01-01 (the kit format has
  no script.md). Not changed here.
- **Deliberate failure:** The `edit` step removes `await` from the three `tap(` calls (Python `str.replace` replaces all three). The edited copy prints `now check the menu` before the three `tapped` lines.
- The narration says a missing await can make a real test check too early / be flaky; it does not quote any Mobilewright error text.

## TODO(verify)

- None for facts. Plain TypeScript, outputs captured from real runs.
