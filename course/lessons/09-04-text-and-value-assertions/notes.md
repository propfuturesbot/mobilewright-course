# 9.4 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/09-04-code/spec.json`). One test.
- Start: app on the empty sign-in form. Menu: 40 items, 6 match "latte", none match "pizza".
- Stills: `09-04/ios-menu.png`/`android-menu.png`, `ios-latte.png`/`android-latte.png` (6 items),
  `ios-empty.png`/`android-empty.png` ("Nothing matches your search").
- Deliberate failure: `toHaveText('6 items')` → `toHaveText('5 items')` (matches the `- **Break:**` line in script.md).
- Test title shortened to fit 68 chars: "checks the text on the menu and the value in the search field" →
  "checks the menu text and the value in the search field". Code otherwise only re-wrapped.
- Dropped as unverified: "both text assertions trim and squash spaces".
- Replace the `fail` terminal with the real output.
