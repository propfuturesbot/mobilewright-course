# 7.4 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/07-04-code/spec.json`.
- **Not device-verified yet** (VERIFIED.md has no section 7 lesson runs). TODO(verify): run once on both
  phones before recording.
- **Render blocker:** test.spec.ts is 27 lines after wrapping; CodeWalk fits at most 16 lines when a
  terminal is shown (see 6.3 notes).
- App starts on the sign-in screen, fields empty.
- Texts checked against `demo-app/src`: title "Sign in to Brew Stop", hint "Demo account: demo@brewstop.app /
  coffee123", placeholder "Search drinks and bakes", empty state "Nothing matches your search",
  field labels "Email" / "Password" (LoginScreen.tsx).
- Matching rules (exact by default, `exact: false` = case-insensitive contains, `getByText` falls back to
  label then value) are consistent with `node_modules/@mobilewright/core/dist/query-engine.js`.
- TODO(verify): VERIFIED.md says every React Native Text is reported twice on iOS. `getByText('Sign in to
  Brew Stop')` and the hint then match two elements on iOS; `toBeVisible` should still pass (first match).
- TODO(verify): the Espresso puzzle (`trap` step): `getByText('Espresso')` finds the first menu row on Android
  and nothing on iOS. Not in the test file and never run. Check it in the Inspector or a scratch test
  before recording; 7.5 is built on it.
- Stills: `07-04/ios-login.png`, `android-login.png`, `ios-search-empty.png`, `android-search-empty.png`
  (menu, "pizza" typed, empty message), `ios-menu.png`, `android-menu.png` (menu top, Espresso visible).
