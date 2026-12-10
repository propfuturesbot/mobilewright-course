# 15.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~95 s) + IDE segment (`video/lectures/15-06-code/spec.json`).
- The IDE starts from lesson 15.5's `test.spec.ts` (`code_from` points there on purpose) and the `guard` edit step
  inserts the Not Now lines; the result is exactly this folder's `test.spec.ts` (checked by script when written).
- Order of recording (AutoFill is ON at the start, left that way by 15.5):
  1. `setup`: `npm run setup:ios-simulator` (turns AutoFill OFF; film the iPhone: Settings > General > AutoFill &
     Passwords > switch off). Still `15-06/ios-settings.png`.
  2. `proved`: 15.5's plain test, `--repeat-each=20 --retries=0`, terminal only. Expect 40 passed.
  3. `guarded`: `MW_AUTOFILL=on npm run setup:ios-simulator`, then this folder's test `--repeat-each=20 --retries=0`
     (film both phones; keep at least one "sheet appears -> Not Now tapped" at normal speed), then
     `npm run setup:ios-simulator` to leave AutoFill OFF for every other lesson.
- Stills: `15-06/ios-save-password.png` (the sheet over the menu, from a 15.5 red run), `15-06/android-menu.png`,
  `15-06/view-tree-ios-sheet.png` (the view-tree-on-failure JSON from a 15.5 iOS failure, showing only the sheet's
  elements), `15-06/ios-settings.png`.
- Sources: VERIFIED.md known issues ("Save Password?" sheet, with the 4-of-4 result for the guarded framework test;
  "Open in 'Brew Stop'?" prompt breaking later tests; issue 4: Back after Add lost one add in two, fixed by waiting
  for the "Added" message, `src/flows/order.flow.ts`); lesson 8.1 undoes its favourite; `LoginScreen.dismissSavePasswordIfShown`
  (3 s timeout, iOS only) is the framework version of the guard; `isVisible({ timeout })` is lesson 8.1's verified pattern.
- Opener card 4 of scene 2 mentions shared accounts: Brew Stop has no server, so this is general advice only, not a
  Brew Stop story (the narration doesn't claim one).

## TODO(verify)

- `proved` and `guarded` really give 40/40 (the 4-of-4 result in VERIFIED.md was the framework test). Replace the
  terminals and their times.
- The guard's 3 s window is long enough on the simulator for the sheet (the framework uses the same 3 s; confirm in
  the `guarded` footage that no run fails because the sheet came later).
- COURSE.md lists "animations" among the causes. Mobilewright 1.0.1 has a `use` option `animations: 'off' | 'on'`
  (`node_modules/mobilewright/dist/config.d.ts`), but this repo never set or ran it, so the lecture does not teach it.
  If the owner wants it, verify `use: { animations: 'off' }` on both phones first and add one explain step.
