# 27.3 notes for the recording lane

- Type: demo. Opener (about 90 s) + IDE segment `27-03-code`, file `clear-cart.spec.ts` (a real spec; it imports
  `../../../src/fixtures` and type-checks: `npx tsc --noEmit -p .` passed on 2026-12-09). It is matched by the config's
  `course/lessons/**/*.spec.ts`, so `npm run test:lessons` and the course canary run it too.
- Start state: app on the sign-in screen (the test opens the cart with a deep link).
- Stills to capture: `27-03/ios-login.png`, `android-login.png`, `ios-clear-dialog.png` / `android-clear-dialog.png`
  (the "Clear cart?" alert), `ios-cart-empty.png` / `android-cart-empty.png`.
- Runs:
  - `pass`: `npx mobilewright test {spec} --repeat-each=3`, both phones, expect 6 passed. One worker by default
    (MW_WORKERS unset), so iOS and Android run one after the other; trim each clip to its own three runs.
  - `fail`: edit `expect(dialog.message).toBe('This removes every item.');` ->
    `expect(dialog.title).toBe('Clear cart?');`. Expect: Android fails (title is "" for a React Native Alert,
    docs/VERIFIED.md known issue 1), iOS passes.

## TODO(verify)

- ORD-007 has never run on a device. If `pass` fails (for example "Clear cart" is below the fold with two lines in
  the cart and `clearAnd` does not scroll), stop and tell the writer; do not change the test to make it pass.
- `fail`: confirm iOS really passes with the title assertion. The narration says "The iPhone reads the title fine".
  If iOS fails too, change `run_fail`'s narration.
- Terminal texts are guesses; replace them with the real output (keep it to ~10 lines).


## Recorded 2026-12-10

- Recorded: pass 6 passed (repeat-each=3, both phones); fail: Android 'Expected "Clear cart?", but received ""', iOS passes (narration confirmed).
