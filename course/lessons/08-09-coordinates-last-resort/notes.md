# 8.9 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/08-09-code/spec.json`). Two tests. Last lecture of section 8;
  the outro hands over to 9.1 (a concept lecture).
- Start: both tests deep-link to `brewstop://login?as=demo` (menu).
- Stills: `08-09/ios-menu.png`/`android-menu.png`, `ios-cart.png`/`android-cart.png` ("Your cart"),
  `ios-dragged.png`/`android-dragged.png` (after the 150-point drag).
- No deliberate failure (pass run only).
- The opener's "x 200, y 780" is a story, not code; no hard-coded coordinate is typed in the IDE.
- The run narration says the Cart tab is tapped "at a different spot on each phone"; true because the two screens
  differ in size, but nothing on screen shows the coordinates. Optional: a small overlay with each phone's box centre.
- Code: re-wrapped to 68 chars only (headers on two lines, one `expect` chain). Same titles.
