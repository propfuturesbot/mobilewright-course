# 9.7 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/09-07-code/spec.json`). One test plus a `toNumber` helper.
- Start: app on the empty sign-in form; the test signs in and taps Latte (`menu-item-5`).
- Data: Latte Small $4.00, Large $5.00.
- Stills: `09-07/ios-latte.png`/`android-latte.png` (Small, $4.00), `ios-large.png`/`android-large.png` ($5.00).
- Deliberate failure: `toBeCloseTo(1)` → `toBeCloseTo(0.5)` (matches script.md's Break line). Fail message format
  from `node_modules/@mobilewright/core/dist/expect.js`: `Expected 1 to be close to 0.5 (precision 2)`. Replace with
  the recorded output.
- The "read the count too early" bug is narrated only (step `trap`); it is not in the tested file.
- Code: unchanged except re-wrapping (header on two lines, masked password fill on two lines). Same title.
