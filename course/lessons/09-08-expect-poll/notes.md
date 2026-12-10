# 9.8 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/09-08-code/spec.json`). One test.
- Start: app on the empty sign-in form; the test signs in, searches "latte", then "mocha".
- Stills: `09-08/ios-menu.png`/`android-menu.png`, `ios-latte.png`/`android-latte.png`, `ios-mocha.png`/
  `android-mocha.png`.
- Deliberate failure: `{ label: 2, rows: 2 }` → `{ label: 2, rows: 3 }`. script.md's Break line
  (`.toEqual({ label: 2, rows: 2 })` → `...rows: 3 })`) still matches the re-wrapped file (line 32). The fail run
  takes ~10 s per phone because of the 10 s timeout. Fail terminal uses the real message format from
  `node_modules/@mobilewright/core/dist/expect.js`; replace with the recorded output.
- Facts from source: default poll intervals `[100, 250, 500, 1000]` ms, default timeout 5000 ms, the message becomes
  the step title (`pollAssertions` in expect.js).
- Test title lost a comma to fit 68 chars: "a search narrows the menu, and the label agrees with the list" →
  "a search narrows the menu and the label agrees with the list". The big `expect.poll(...)` is re-wrapped
  Prettier-style over lines 24-32; same code.
- iOS: `rows.count()` counts buttons, which are not double-reported on iOS (lesson passed on both phones).
