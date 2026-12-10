# 10.2 Adding assertions and device actions in Codegen: notes for the recording lane

Lecture shape: CourseSmith opener (`opener.md`) -> **Codegen screen recording** (below) -> IDE segment
(`course/video/lectures/10-02-code/spec.json`).

## Files

- `recorded-cart.draft.ts`: the code we expect Codegen to write for the recording below, wrapped onto
  68-character lines (the narration says the editor formatted it on paste). It is the IDE segment's
  `code_from` AND the starting point of lecture 10.3. Named `.draft.ts` so `npm run test:lessons` skips it
  (it fails on Android on purpose).
- No `test.spec.ts` in this folder: the clean version is lecture 10.3's `test.spec.ts`.

## Before recording

- iPhone simulator, Brew Stop installed, `npm run setup:ios-simulator` already run.
- Start with Brew Stop **open on the sign-in screen** (the deep link signs the demo user in by itself).
- Android emulator booted (for the IDE run).

## Codegen screen recording (about 2.5 min)

What each button records is from `node_modules/@mobilewright/inspector/public/js/codegen.js` (1.0.1).

| # | Do on screen | SAY |
| --- | --- | --- |
| 1 | `npx mobilewright codegen`, pick the iPhone. Empty test in the editor. | "Same start as last time: npx mobilewright codegen, and I pick the iPhone. Empty test on the right." |
| 2 | Click **Open URL** (the link icon above the phone). Type `brewstop://cart?add=1,201`, press Open. | "First, a device action. The link button over the phone is Open URL. I give it one of Brew Stop's deep links: cart, add items one and two oh one. That's an Espresso and a Butter Croissant." |
| 3 | iOS shows "Open in 'Brew Stop'?". Click **Open** on the screenshot. The cart appears. | "And the iPhone asks: open in Brew Stop? I click Open. Codegen taps it, and writes that tap down too. Remember this line." |
| 4 | Click **Assert text** in the toolbar (it stays pressed), then click the total `$5.00` on the screenshot. The button pops back up. | "Now the check. Assert text, then I click the total. That writes expect, to have text, five dollars. And the button pops back up by itself: one click is one assertion, then we're back to tapping." |
| 5 | Click the **Settings** tab. If the picture is slow to change, click it a second time (we want this double click in the recording: it is a cleanup item in 10.3). | "Settings tab. The picture is a bit slow, so I click again. That happens all the time when you record, and it'll matter next lecture." |
| 6 | Click **Assert value**, then click the Display name field (shows "Demo"). | "Assert value is for fields. I click the name field, and it writes to have value, Demo." |
| 7 | Click the phone's **status bar clock** at the top of the screenshot. | "Now watch what happens if I click somewhere with no element under it, like the clock at the top. There's nothing in our app there, so Codegen can't find a locator. It writes screen dot tap, with two numbers. Coordinates." |
| 8 | Click **Set location** (pin icon). Latitude `35.6595`, longitude `139.7005` (Tokyo, Shibuya; `src/data/places.ts`). Press Set. | "Set location moves the phone's GPS. I'll put it in Tokyo. It writes device dot set geolocation. We'll use this properly in section thirteen, with the store finder." |
| 9 | Click the **View tree** button. The tree pane opens. Hover a few rows (the screenshot highlights each). Shift-click the Save button on the screenshot: it is selected in the tree and its detail pane shows Tap, Double tap, Long press. Do NOT press them. | "Last, the view tree. Every element on the screen, as a list. Hovering a row highlights it on the phone. And Shift-click does the opposite: it finds what I clicked in the tree, without tapping the phone. From the detail pane I could tap, double tap or long press anything, even an element too small to hit on the picture." |
| 10 | Click **Copy test**, Control+C in the terminal. | "Copy test, and let's read it." |

Also say (over step 9 or 10) one honest limit seen in codegen.js: Codegen records taps, double taps,
long presses, fills, the device buttons, links and locations. It does not record swipes or scrolling.
The narration line is in the IDE segment's `limits` step, so nothing extra is needed here.

After recording: replace `recorded-cart.draft.ts` with the real output (keep the 68-character wrapping),
and update `marks`/`focus` in `10-02-code/spec.json` and the `edit` texts in `10-03-code/spec.json`.

## IDE segment and runs

- File tab: `recorded-cart.spec.ts`.
- The run uses the draft as it is. To record it, copy the draft to a temporary
  `course/lessons/10-02-assertions-and-device-actions-in-codegen/recorded-cart.spec.ts`, run
  `npx mobilewright test 10-02`, then delete the copy.
- Expected: **iPhone passes, Android fails** at the `Open` line, because Android never asks
  "Open in Brew Stop?" (docs/VERIFIED.md). That failure is the point of the run; the narration says so.
- Run videos: `10-02/fail-ios-t.mp4` (passes) and `10-02/fail-android-t.mp4` (fails). Stills:
  `10-02/ios-cart.png`, `10-02/android-cart.png`.

## TODO(verify)

- TODO(verify): Codegen's Open URL on the iPhone simulator triggers the "Open in 'Brew Stop'?" prompt
  (it does for `device.openUrl` in tests), and Codegen records the Open tap as
  `getByRole('button', { name: 'Open' })` (with or without `.nth()`).
- TODO(verify): what Assert text records for `cart-total` on the iPhone. iOS reports React Native text twice
  (docs/VERIFIED.md), so the Inspector's duplicate handling (`locatorCode` in inspector `app.js`) is
  expected to add `.nth(...)`. The draft assumes `.nth(1)`; use whatever is really written. If no `.nth`
  appears, remove the `nth` step in 10.2 and the `nth` edit in 10.3, and say instead that `.nth()` shows up
  whenever a locator matches several elements (show the Inspector's "dup" from 7.7 as the example).
- TODO(verify): a click on the status bar records `await screen.tap(x, y)` (codegen.js does this when no
  element with a recordable locator is under the click). Use the real numbers.
- TODO(verify): Assert value on `settings-name` records `toHaveValue('Demo')`.
- TODO(verify): the Android failure message for the `Open` line (expected: the locator wait times out after
  the 5-second action timeout). Paste the real text into `terminal.fail`.

## Recorded 2026-12-10

- Real Codegen session (npx mobilewright codegen, iPhone 18 Pro simulator) driven in a Playwright Chromium window
  with video on; clips per beat are the new part a (`<id>a-code`), the IDE part is `<id>b-code`. The draft file now
  holds Codegen's real output (see the lecture narration for how it differs from the earlier prediction).
