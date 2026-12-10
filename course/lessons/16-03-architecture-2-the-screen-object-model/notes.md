# 16.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~65 s) + IDE segment (`video/lectures/16-03-code/spec.json`), file shown as
  `screen-objects.spec.ts` (code: `test.spec.ts` here, 85 lines; the editor scrolls).
- Same scenario and test name as 16.2 (see 16.2 notes). Start: sign-in screen, signed out, empty cart.
- iPhone: AutoFill off on the simulator (`npm run setup:ios-simulator`); this file has no Save Password guard.
- The screen classes are written in the spec file on purpose (one file on screen). They are a smaller copy of the
  real `src/screens/*` (`ScreenObject` mirrors `BaseScreen.id()`; `ItemScreen.goBack()` is the same code as
  `src/screens/item.screen.ts`). Uses only APIs from src/: `getByTestId`, `fill(..., { mask })`, `tap`,
  `scrollIntoViewIfNeeded`, `screen.goBack()`.
- Deliberate leftovers, named in the narration: `tab-cart` is typed in the test (no tab-bar object yet; the real
  `TabBar` is lecture 17.8), and the email, password, item 5 and "$5.00" are literals (the data layer arrives in 16.4).
- Stills: `16-03/ios-login.png`, `android-login.png`, `ios-item.png`/`android-item.png`, `ios-cart.png`/`android-cart.png`
  (same screens as 16.2; re-use them if the lane prefers).
- Runs: `pass` only. No deliberate failure.
- `openItem` waits for `menu-spinner` to be hidden first (line 35): without it the iPhone run failed with "Element
  not scrolled into view after 10 swipes" (the list loads 0.7 s after the title; see 16.2 notes). The real
  `src/screens/menu.screen.ts` does the same wait in `expectLoaded()`.

## TODO(verify)

- Terminal `pass` output is a placeholder: replace with the real output.
