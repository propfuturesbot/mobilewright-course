# 3.7 Your editor: notes for the recording lane

Shape: opener -> IDE segment (`03-07-code/spec.json`). Phones: both on the sign-in screen (`03-07/ios-login.png`,
`03-07/android-login.png`). File: `test.spec.ts` (6 lines, test ID `login-title` from demo-app LoginScreen.tsx).

## Runs
- `typo`: `npm run typecheck` with `getByTestId` -> `getByTestID` applied to the lesson file, expect fail. Real output
  captured 2026-12-09 from a temporary copy of this file (same line numbers, file name typo.spec.ts; the copy was deleted).
  Each error line was WRAPPED onto 2-3 terminal lines to fit the panel, and npm's "> mobilewright-framework@1.0.0
  typecheck" header was dropped. Keep that format when replacing. The edit must be applied to the file tsc sees
  (`course/lessons/03-07-your-editor/test.spec.ts`), then reverted.
- `pass`: `npx mobilewright test {spec}`, both phones; the config's local target already uses 2 workers
  (src/config/targets.ts, docs/VERIFIED.md issue 10). Terminal text is expected output: replace with the real one.
- `vscode`: optional MANUAL stills of the real VS Code (autocomplete list, red squiggle).

## TODO(verify)
- The hover signature shown is built from node_modules/@mobilewright/core/dist/screen.d.ts
  (`getByTestId(testId: string): Locator`); check the real VS Code hover text matches.
- `code` CLI is not installed on this Mac; VS Code itself must be installed for the stills.
