# 17.6 notes for the recording lane

- Type: demo (framework walk). Opener (`opener.md`, ~75 s) + IDE segment (`video/lectures/17-06-code/spec.json`).
  No phones.
- Code shown: `base.screen.ts.txt` here = the whole of `src/screens/base.screen.ts`, re-wrapped to <= 68
  characters (checked token-for-token against the real file). 40 lines.
- Line 31 in the terminal output (`grep`) is the real file's line number; in the re-wrapped tab the same line is 38.
  The narration does not say a number.
- Loaded markers named: login `login-title`, cart `cart-title` (src/screens/login.screen.ts, cart.screen.ts).
- `ItemScreen.goBack()` example (Android `screen.goBack()`, iPhone `item-back`): src/screens/item.screen.ts. This
  pays off the "as you'll see in lecture 17.6" promise in 17.4.
- Rules named: S1 (no `expect(` in src/screens except base.screen.ts), S2 (no `.getByText(` in src/screens), F1
  (no `expect(` in src/flows).
- Runs (terminal only): `expects` = `grep -rn "expect(" src` (real output at writing time: one line,
  `src/screens/base.screen.ts:31`); `lint` = `npm run lint:framework` (real output at writing time).
