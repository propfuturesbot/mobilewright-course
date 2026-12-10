# 7.6 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/07-06-code/spec.json`.
- **Not device-verified yet** (VERIFIED.md has no section 7 lesson runs). TODO(verify): run once on both
  phones before recording.
- **Render blocker:** test.spec.ts is 27 lines after wrapping; CodeWalk fits at most 16 lines when a
  terminal is shown (see 6.3 notes).
- App starts on the sign-in screen. No favourites marked (a favourite changes a row's label).
- Data checked against `demo-app/src/data.ts`: coffee order Espresso (id 1), Americano (2), Flat White,
  Cappuccino (4), Latte (5), ... Iced Latte (10), Vanilla Latte (13), Caramel Latte (14).
- The old "problem" chunk (`screen.getByRole('button')` alone) is narrated over menu stills, not typed.
- API facts consistent with the 1.0.1 source (`locator.js`, `query-engine.js`): `filter` options
  hasText / hasNotText / has / hasNot; `hasText` is a case-insensitive contains over the subtree;
  `first()`, `last()`, `nth()`; actions take the first match.
- TODO(verify): `rows.nth(1)` is Americano on BOTH phones, i.e. `menu-list` contains only the row buttons
  (no header or filter buttons) in the same order on iOS and Android.
- TODO(verify): `hasText: 'Latte'` + `.first()` picks plain Latte on both phones (Latte is id 5, before the
  other lattes).
- TODO(verify): the old script also said "a negative number counts from the end" for `nth`; dropped from the
  narration because it was not checked.
- Stills: `07-06/ios-login.png`, `android-login.png`, `ios-menu.png`, `android-menu.png`.
