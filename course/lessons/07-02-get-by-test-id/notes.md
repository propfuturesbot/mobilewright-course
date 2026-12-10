# 7.2 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/07-02-code/spec.json`.
- **Not device-verified yet.** `docs/VERIFIED.md` lists lesson runs for sections 6, 8 and 9 only. This
  lesson's test.spec.ts must pass on both phones before recording. TODO(verify): run it once.
- **Render blocker:** test.spec.ts is 23 lines after wrapping; CodeWalk fits at most 16 lines when a
  terminal is shown (see 6.3 notes).
- Data checked against `demo-app/src/data.ts`: Masala Chai is id 101 (Tea starts at 101), base price $2.50,
  Large adds $1.00 -> $3.50. Confirmation text "Added {size} {name} to your cart" (ItemScreen.tsx).
- App starts on the sign-in screen.
- The `wrong_way` / `right_way` edits are on screen only (no run between them). The old script showed
  that comparison as a text block; now it is an edit in the real file, put back before the run.
- Stills: `07-02/ios-login.png`, `android-login.png`; `ios-menu-tea.png`, `android-menu-tea.png` (menu,
  Tea filter on); `ios-item-large.png`, `android-item-large.png` (Masala Chai, Large, $3.50).
- getByTestId matching (exact; Android `<package>:id/<name>` suffix accepted): consistent with the 1.0.1
  source in `node_modules/@mobilewright/core/dist/query-engine.js`.
