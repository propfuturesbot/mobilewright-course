# 13.1 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~100 s) + IDE segment (`video/lectures/13-01-code/spec.json`).
- Start: sign-in screen on both phones.
- Stills: `13-01/ios-login.png`, `android-login.png`, `ios-open-prompt.png` (the iOS "Open in 'Brew Stop'?" system
  prompt; if it does not appear on this simulator, use `ios-latte.png` and drop the words "see that box flash up"
  from `run_pass`), `ios-latte.png`/`android-latte.png` (item page for Latte, $4.00).
- Deliberate failure: `'brewstop://item/5'` -> `'brewstop://item/1'` (Espresso). Test 1 fails on both phones; the
  four signed-in tests still pass.
- Facts: links and what they do come from demo-app/App.tsx `handleLink` ("A link that needs a signed-in user signs
  the demo user in first"); Latte = id 5, $4.00 small (src/data/menu.ts, ItemScreen default size Small); Masala Chai
  = id 101. The iOS prompt, why the helper exists, and framework rule C3 (no `openUrl` outside
  src/utils/navigator.ts) are in docs/VERIFIED.md and tools/check-framework.mjs. `device.goto` alias: device.d.ts.
- The `openLink` helper is the same guard as lessons 8.x, moved into a function; it is copied into every
  section-13 lesson file so each file stands alone.
- New lesson code, not yet run on a device.
