# 7.3 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/07-03-code/spec.json`.
- **Not device-verified yet** (VERIFIED.md has no section 7 lesson runs). TODO(verify): run once on both
  phones before recording.
- **Render blocker:** test.spec.ts is 27 lines after wrapping; CodeWalk fits at most 16 lines when a
  terminal is shown (see 6.3 notes). This file needs it most.
- App starts on the sign-in screen, Remember me OFF. The second test depends on that (`not.toBeChecked`).
  A restart is not a wipe: if Remember me was saved on by an earlier run, the test fails. Make sure no
  earlier test left it on (or the app does not persist it). TODO(verify).
- The three `exact_*` edits change line 9 on screen only, no run (the old script showed them as a text
  block). Each is a plain replace; they end with the original line restored before the run.
- TODO(verify) (COURSE.md "Verify on device"): the role name for text fields. The 1.0.1 source maps
  `textfield` to EditText / TextField / SecureTextField / ReactEditText (`query-engine.js` ROLE_TYPE_MAP),
  so `'textfield'` should work; confirm on both phones, including the iOS password field.
- TODO(verify): the menu row's accessible name is `"Earl Grey, $2.75"` on both phones (label set in
  MenuScreen.tsx; price from data.ts: 2.50 + 0.25). A row marked favourite gets ", favorite" appended,
  which the `^Earl Grey,` pattern tolerates.
- TODO(verify): the `header` role note. The source maps header to navigationbar / toolbar / header types;
  how Brew Stop's titles are reported is unchecked, so the narration only says "check it in the Inspector".
- Stills: `07-03/ios-login.png`, `android-login.png`, `ios-menu-tea.png`, `android-menu-tea.png`.
