# 17.9 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE segment (`video/lectures/17-09-code/spec.json`).
- Code shown: `flows.ts.txt` here = `src/flows/auth.flow.ts` and `src/flows/order.flow.ts` one after the other,
  re-wrapped to <= 68 characters, with the import blocks left out (marked "(excerpt: ...)"). Everything else was
  checked token-for-token against the real files. 102 lines; the editor scrolls. Tab name "src/flows (2 files)".
- Run: the REAL suite test `a customer orders a drink from the menu` (tests/cart/order.spec.ts) via
  `--grep "orders a drink"`. It uses `auth.startSignedIn()`, `menuScreen.openItem`, `itemScreen.choose/add`,
  `order.openCart()`, and `cartScreen.placeOrderAnd('accept')`. Start: any state (the deep link signs in).
- `report` is MANUAL (HTML report with the "Start signed in (deep link)" step), shown with a `REPORT` phones entry.
- Facts: "one add in two was lost": docs/VERIFIED.md item 4. Stopwatch values in opener scene 2 (6 s vs 1 s) are
  illustrative; the narration gives no numbers.
- Rules named: F1 (no expect in flows), T3 (no sleep / waitForTimeout / setTimeout in src and tests).
- Stills: `17-09/ios-login.png`, `android-login.png`, `report-steps.png`.

## TODO(verify)

- Terminal `pass` output is a placeholder: replace with the real output.
- `run_pass` narration describes the test's steps (Open prompt tapped on the iPhone, latte Large, $5.00, place
  order, order number). Check it against the recording; on Android there is no Open prompt.
