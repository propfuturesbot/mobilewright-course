# 15.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment (`video/lectures/15-02-code/spec.json`).
- Start: sign-in screen; the test deep-links to `brewstop://login?as=demo` (menu, "Hi Demo, what would you like?").
- Deliberate failure: `getByTestId('menu-title')` -> `getByTestId('menu-heading')` (line 12). The expect waits for the
  full expect timeout, then fails with "... but no matching element was found" (`core/dist/expect.js`).
- After the fail run, run `npx mobilewright show-report` and capture three stills:
  - `15-02/report-attachments.png`: the failed iOS test in the HTML report, showing the screenshot and the
    `view-tree-on-failure` attachment.
  - `15-02/view-tree-ios.png` and `15-02/view-tree-android.png`: the opened JSON, scrolled to the node whose `text`
    (or `label`) is "Hi Demo, what would you like?", with its test-ID field visible. Highlight that node if possible.
- Stills also: `ios-login.png`, `android-login.png`, `ios-menu.png`, `android-menu.png`.
- Facts: `viewTree` option, values `'on-failure' | 'off'`, default `'off'` (`@mobilewright/test` `fixtures.d.ts`,
  `fixture-helpers.js` `parseViewTreeOption`); attachment name `view-tree-on-failure`, JSON of `screen.viewTree()`
  (`fixtures.js` lines 185-191). ViewNode fields: `type, label, identifier, resourceId, value, text, placeholder,
  isVisible, isEnabled, isSelected, isFocused, isChecked, bounds, children, raw` (`@mobilewright/protocol` types.d.ts).
  The repo sets `viewTree: 'on-failure'` at the top level of `mobilewright.config.ts`.

## TODO(verify)

- `test.use({ viewTree: 'on-failure' })` in a spec file (the fixture is declared `{ option: true }`, so it should
  work; the repo only sets it in the config, where it is already on, so this line can't be proven by this run alone).
  If `test.use` rejects it, delete lines 3-4 and change the `l4_*` steps to show the config line instead.
- Which ViewNode field holds the React Native testID on each platform (`identifier` on iOS; `resourceId` or
  `identifier` on Android?). The `tree` narration says only "its test ID"; name the field on screen once known.
- Whether React Native's duplicate text nodes on iOS (VERIFIED.md: text reported twice) show as two nodes with
  "Hi Demo..." in the tree; if so, mention "you'll see it twice on the iPhone, that's a known iOS quirk".
- The `fail` terminal lines are a guess (including the attachment line); replace with the real output.
