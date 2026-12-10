# 8.1 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~90 s) + IDE segment (`video/lectures/08-01-code/spec.json`).
- Start: app launched by the runner on the sign-in screen; the test deep-links to `brewstop://login?as=demo` (menu).
- Data: Espresso (`menu-item-1`) must NOT be a favourite at start. The test removes the star it adds.
- Stills: `08-01/ios-login.png`, `android-login.png`, `ios-open-prompt.png` (the iOS "Open in Brew Stop?" prompt, if it
  shows; otherwise use `ios-menu.png`), `ios-menu.png`/`android-menu.png`, `ios-favorite.png`/`android-favorite.png`
  (star on Espresso), `ios-item.png`/`android-item.png` (Espresso page).
- Code changes from the old script: re-wrapped to 68 chars only (test header on two lines, two `expect` chains broken
  onto `.toBeVisible()` / `.toHaveText()`). Same code, same test title.
- Deliberate failure (multi-line edit, the old Break regex cannot express it): in a broken copy, the FIRST
  `longPress({ duration: 1000 })` becomes `longPress()`. Replace this exact text:
  `await espresso.longPress({ duration: 1000 });\n  await expect(screen.getByLabel('Espresso, $3.00, favorite'))`.
- TODO(verify): the fail run. VERIFIED.md known issue 5 says a default `longPress()` was treated as a tap on Android;
  confirm the broken copy really fails on Android and record what iOS does. The narration says "Whatever the iPhone
  does here, it doesn't save you", which is true either way; if Android unexpectedly passes, drop the break + fail steps.
- Replace the `fail` terminal with the real output (the expected/received lines are a guess).
