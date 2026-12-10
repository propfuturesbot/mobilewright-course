# 9.6 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/09-06-code/spec.json`). One test.
- Start: app on the empty sign-in form; the test signs in and searches the menu.
- Data: "mocha" → Mocha and Hazelnut Mocha (2), "espresso" → 1 row, "pizza" → none.
- Stills: `09-06/ios-menu.png`/`android-menu.png`, `ios-mocha.png`/`android-mocha.png`, `ios-espresso.png`/
  `android-espresso.png`, `ios-empty.png`/`android-empty.png`.
- Deliberate failure: `toHaveCount(2)` → `toHaveCount(3)` (matches script.md's Break line). The fail terminal uses
  the real message format from `node_modules/@mobilewright/core/dist/expect.js` ("Expected element count to be 3,
  but got 2"); replace with the recorded output anyway.
- The iOS double-text quirk (VERIFIED.md) is stated in step `l11_why` as the reason we count buttons, not text.
- Code: re-wrapped to 68 chars only. Same title.
