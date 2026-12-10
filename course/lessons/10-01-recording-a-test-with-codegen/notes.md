# 10.1 Recording a test with Codegen: notes for the recording lane

Lecture shape: CourseSmith opener (`opener.md`) -> **Codegen screen recording** (below, voiced from the
lines marked SAY) -> IDE segment (`course/video/lectures/10-01-code/spec.json`).

## Files

- `recorded-order.draft.ts`: what we expect Codegen to produce. It is the IDE segment's starting code
  (`code_from`). It is named `.draft.ts` so `npm run test:lessons` does not pick it up.
- `test.spec.ts`: the file after the IDE segment's two hand edits (rename + two checks). Applying the
  `edit` steps of `spec.json` to the draft gives exactly this file. This is the file the run records.

## Before recording

- iPhone simulator with Brew Stop installed and `npm run setup:ios-simulator` already run (AutoFill off,
  otherwise the "Save Password?" sheet appears after sign-in and the recording stalls).
- App on the **sign-in screen**, signed out. If the welcome banner shows, dismiss it before you start
  (do it before pressing Record, or delete the line Codegen writes for it).
- Android emulator booted too (it appears in the device list, and the IDE run uses it).
- Browser window about 1280x800, Codegen theme left at the default ("Void").

## Codegen screen recording (about 2.5 min)

Facts used below come from `node_modules/@mobilewright/inspector/public/codegen.html` and `js/codegen.js`
(Mobilewright 1.0.1).

| # | Do on screen | SAY |
| --- | --- | --- |
| 1 | Terminal: `npx mobilewright codegen`. The terminal prints "Mobilewright Codegen running at http://localhost:<port>/codegen" and the browser opens. | "In the terminal, I type npx mobilewright codegen. It starts a small server on my own machine and opens it in the browser. If the browser doesn't open by itself, just copy the address it prints." |
| 2 | Pick the iPhone in the **Device** dropdown at the top. Screenshot appears on the left, the code editor on the right with an empty test. | "At the top I choose the device, the iPhone. On the left there's a live picture of the phone. On the right, the code. Look, it already wrote the skeleton: an import, and a test called, well, test. Recording is already on, that's the red Record button." |
| 3 | Point at the **Target** dropdown (Test Runner / Library). Leave it on Test Runner. | "One setting to check: Target. Test Runner writes a test for npx mobilewright test, which is what we want. Library writes a plain script instead." |
| 4 | Hold Shift and click the email field on the screenshot. The view tree opens on the right with the field selected, and the detail pane shows Tap, Double tap, Long press, Fill. | "Now the email. Here's the one thing that surprises everybody: clicking a field doesn't type into it. To type, I hold Shift and click the field. That selects it without touching the phone, and opens its details." |
| 5 | Click **Fill**, type `demo@brewstop.app`, press Fill. The phone shows the email; the editor gains the `login-email` fill line. | "I press Fill, type the demo address, and press Fill again. Watch the phone. The email goes in. And on the right, one new line: get by test ID login email, fill." |
| 6 | Same for the password: Shift-click, Fill, `coffee123`. | "Same for the password. Notice it writes the password in plain text, no mask. Keep that in mind, we'll come back to it." |
| 7 | Click **Sign in** on the screenshot. Wait for the menu to appear in the picture. | "Now a normal click on Sign in. Codegen taps the real button, and writes a tap. The picture refreshes by itself, and there's the menu." |
| 8 | Click the **Latte** row, then **Large**, then **Add to cart**. Wait for each screen to refresh before the next click. | "Latte. Large. Add to cart. Every click is one line, and every line uses a test ID, because Brew Stop has them. I'm waiting for the picture to catch up between clicks, and that's worth remembering too." |
| 9 | Click the **Cart** tab. | "And the Cart tab. That's our flow." |
| 10 | Hover the **Copy test** button, click it. The icon turns into a check mark. | "Copy test puts the whole file on the clipboard. Let's take it to the editor and read what the machine wrote." |
| 11 | Back in the terminal, Control+C to stop Codegen. | "And Control C stops Codegen." |

After the recording, compare the editor content with `recorded-order.draft.ts`. If the real recording
differs (different locator, an extra line), update the draft AND `test.spec.ts` AND the `marks`/`edit`
texts in `spec.json`, so the video shows what Codegen really wrote.

## IDE segment

- File tab: `recorded-order.spec.ts` under `tests/`. The draft appears pasted in one go (an `explain` with
  all lines shown), then two `edit` steps: rename + `item-added` check, then the `cart-total` check.
- Run: `test.spec.ts` on both phones, pass. Record with
  `npx mobilewright test 10-01` (the project config has both projects; `10-01` is matched against the file path).
- Phone stills: `10-01/ios-cart.png`, `10-01/android-cart.png` (cart with one Large Latte, $5.00), and
  `10-01/ios-login.png`, `10-01/android-login.png`.

## TODO(verify)

- TODO(verify): the exact code Codegen writes for this flow on the iPhone, especially whether every
  element is recorded by test ID (`menu-item-5`, `item-size-large`, `item-add`, `tab-cart`), and that
  the generated test signature is `async ({ device, screen })` (it is in codegen.js 1.0.1).
- TODO(verify): Shift-click opens the view tree with the element selected, and the detail pane's Fill
  button records `locator.fill()` (codegen.js says so; not yet clicked through on this machine).
- TODO(verify): the terminal text printed by `npx mobilewright codegen` (cli.js prints
  "Mobilewright Codegen running at <url>"; port is random by default, `--port` sets it).
- TODO(verify): `test.spec.ts` passes on both phones. If the `item-added` check ever fails because the
  message disappears before it is read, tell the writer; do not add a sleep.
- TODO(verify): whether tapping `tab-cart` straight after `item-add` (the raw draft, no check) can lose the
  add, as `OrderFlow.addFromMenu` found for Android Back (docs/VERIFIED.md, Known issue 4). The narration
  says only that a person waits for "Added" and a test should too; it does not claim the draft fails.

## Recorded 2026-12-10

- Real Codegen session (npx mobilewright codegen, iPhone 18 Pro simulator) driven in a Playwright Chromium window
  with video on; clips per beat are the new part a (`<id>a-code`), the IDE part is `<id>b-code`. The draft file now
  holds Codegen's real output (see the lecture narration for how it differs from the earlier prediction).
