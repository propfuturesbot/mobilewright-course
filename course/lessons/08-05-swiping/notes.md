# 8.5 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/08-05-code/spec.json`). Two tests.
- Start: both tests deep-link to `brewstop://login?as=demo` (top of the menu).
- Stills: `08-05/ios-menu.png`/`android-menu.png`, `ios-scrolled.png`/`android-scrolled.png` (after the flick, Espresso
  gone), `ios-nudged.png`/`android-nudged.png` (after the 150-point drag).
- No deliberate failure (pass run only).
- Code: re-wrapped to 68 chars only (test headers on two lines). Same titles.
- The old script said the slow drag moves "about two rows"; dropped (not measured). Narration says "a little".
- The `method` hover signatures are shortened for the hover card; full types are in
  `node_modules/@mobilewright/core/dist/{locator,screen}.d.ts`.
