# 8.8 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/08-08-code/spec.json`). Three tests.
- Start: test 1 `brewstop://item/5` (Latte), test 2 `brewstop://settings`, test 3 `brewstop://cart?add=1,201`
  (two items), then `brewstop://item/5`.
- Stills: `08-08/ios-latte.png`/`android-latte.png`, `ios-large.png`/`android-large.png` (Large selected, $5.00),
  `ios-settings.png`/`android-settings.png`, `ios-saved.png`/`android-saved.png`, `ios-cart.png`/`android-cart.png`
  ("Cart (2)" on the tab), `ios-cart3.png`/`android-cart3.png` ("Cart (3)").
- No deliberate failure (pass run only). The "read the count too early" trap is narrated only (step `trap`), not
  typed, since it is not in the tested file; 9.7 shows it in full.
- VERIFIED.md: this lesson once failed on Android from a run collision (two runs at once) and once on iOS before a
  fix; it then passed twice in a row on both. Record it alone, with one process.
- iOS double-reported text (VERIFIED.md known issue) is stated in step `l44_why`.
- Code: re-wrapped to 68 chars only (`itemsBefore` is now on three lines, 42-44). Same titles.
