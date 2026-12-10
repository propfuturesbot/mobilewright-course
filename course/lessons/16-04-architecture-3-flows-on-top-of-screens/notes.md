# 16.4 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment (`video/lectures/16-04-code/spec.json`), file shown as
  `flows.spec.ts` (code: `test.spec.ts` here, 65 lines).
- Same scenario and test name as 16.2 (see 16.2 notes). Start: sign-in screen, signed out, empty cart.
- The file imports the framework's REAL screen objects (`src/screens/*`) and data (`src/data/users.ts`,
  `src/data/menu.ts`), and defines two small flows in the file. They mirror the real flows:
  `SignInFlow.as` = `AuthFlow.signInThroughForm` minus `login.expectLoaded()`; `AddToCartFlow.add` =
  `OrderFlow.addFromMenu` + `OrderFlow.openCart` (minus the `menu.expectLoaded()` in between).
- Includes `LoginScreen.dismissSavePasswordIfShown()`, so the iPhone "Save Password?" sheet is handled even with
  AutoFill on (waits up to 3 s on iOS when no sheet appears; that is expected).
- The import paths go up three folders (`../../../src/...`) because the lesson lives in `course/lessons/<id>/`.
  Framework rule T1 (tests import only from src/fixtures) applies to `tests/`, not to lesson files; 16.6 shows the
  rule-following version.
- `if (!platform) throw ...` is needed because the real screens take `Platform` ('ios' | 'android'), while the
  `platform` fixture is typed `'ios' | 'android' | undefined`. `src/fixtures/index.ts` does the same check in its
  `os` fixture.
- Stills: `16-04/ios-login.png`, `android-login.png`, `ios-item.png`/`android-item.png`, `ios-cart.png`/`android-cart.png`.
- Runs: `pass` only. If convenient, also grab the HTML report showing the two named steps ("Sign in as
  demo@brewstop.app", "Add Large Latte"); not used in the spec, but 16.7 could use it.

## TODO(verify)

- Terminal `pass` output is a placeholder: replace with the real output.
