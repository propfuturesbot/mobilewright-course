# 16.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~65 s) + IDE segment (`video/lectures/16-06-code/spec.json`), file shown as
  `fixtures.spec.ts` (code: `test.spec.ts` here, 15 lines).
- Same scenario and test name as 16.2. Start: sign-in screen, signed out, empty cart.
- Uses the framework exactly as `tests/` does: one import from `src/fixtures` (path `../../../src/fixtures`
  from a lesson folder), fixtures `auth`, `order`, `cartScreen`, flows `AuthFlow.signInThroughForm`,
  `OrderFlow.addFromMenu` and `OrderFlow.openCart`, data `users`, `menu`, `priceOf`, and a tag.
- Why sign in through the form here: the five architectures must do the same steps. In the real suite a test that
  is not about signing in uses `auth.startSignedIn()` (deep link) instead; 17.9 and 18.x explain that. Nothing in
  this lecture says otherwise.
- `report` is MANUAL: the HTML report's step titles come from `test.step` in `src/flows/auth.flow.ts`
  ("Sign in as ${user.email}") and `src/flows/order.flow.ts` ("Add ${size} ${drink.name} from the menu").
  `openCart()` has no step of its own. Shown with a phones entry labelled `REPORT`.
- Stills: `16-06/ios-login.png`, `android-login.png`, `ios-item.png`/`android-item.png`, `ios-cart.png`/`android-cart.png`,
  `report-steps.png`.
- Runs: `pass`, then `report` (manual). No deliberate failure.

## TODO(verify)

- Terminal `pass` output is a placeholder (including whether the list reporter prints the `@regression` tag in the
  title line): replace with the real output.
- The report screenshot: confirm the step titles read exactly as the narration says.
