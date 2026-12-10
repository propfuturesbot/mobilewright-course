# 5.6 notes for the recording lane

- **Two IDE segments**, because CodeWalk shows one file per walk:
  `course/video/lectures/05-06-code/spec.json` (menu.ts: exports, no run, no outro; its last step speaks the transition
  "let's go and borrow from it, in a second file") and `course/video/lectures/05-06b-code/spec.json` (order.ts: import,
  runs, remember, outro). Join order: CourseSmith opener -> 05-06 -> 05-06b. Build each with
  `python3 course/video/tools/codewalk.py 05-06 --render` and `... 05-06b --render`.
  If the tooling should not take a `b` id, an alternative is one walk on order.ts with menu.ts shown in a `method` hover,
  but the owner's rule (code never hidden) favours two segments.
- **No phones.** `"phones": []`, no recordings.
- **Run:** `cd course/lessons/05-06-imports-exports-files && npx tsx order.ts` (prints `menu.ts loaded (...)` first,
  showing that importing runs the file once).
- **Deliberate failure:** the `edit` step adds `recipe` to the import (`money, recipe } from './menu';`).
  `npx tsc --noEmit order.ts` prints `order.ts(2,34): error TS2459: Module '"./menu"' declares 'recipe' locally, but it is
  not exported.` (real output, 2026-12-09; wrapped onto two terminal lines in spec.json). tsx alone would not catch it,
  so the failing run uses tsc.
- Both files are included by the repo's `tsconfig.json` (`course/lessons`), and `npm run typecheck` passes with them.
  The import is extensionless (`'./menu'`), which works because the repo is CommonJS (`module: NodeNext`, no `"type": "module"`).
- `npm run lint:lessons` reports "missing script.md" for this folder, as it already does for 01-01.

## TODO(verify)

- None for facts. Confirm the two-segment join is acceptable to the build/join lane.
