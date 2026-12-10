# 8.4 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/08-04-code/spec.json`).
- Start: deep link `brewstop://login?as=demo` (menu, All filter, empty search, 40 items).
- Stills: `08-04/ios-menu.png`/`android-menu.png` (top of menu), `ios-scone.png`/`android-scone.png` (Scone visible at
  the bottom), `ios-item.png`/`android-item.png` (Scone item page).
- No deliberate failure (pass run only).
- Code: re-wrapped to 68 chars only. The `direction: 'down', maxSwipes: 15` options object is now on three lines
  (17-20). Same test title.
- Fact source for "default 10 swipes" and "'up' scrolls the content down": the `ScrollIntoViewOptions` JSDoc in
  `node_modules/@mobilewright/core/dist/locator.d.ts`.
- Dropped from the old script because not verified: "if it can see the element partly, it works out the direction
  itself".
- Known iOS flake (VERIFIED.md): "Element not scrolled into view after 10 swipes" once in another test. If the take
  fails, re-record.
