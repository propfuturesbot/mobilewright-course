# 18.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment `course/video/lectures/18-07-code/spec.json`.
- Code file: `deep-links.spec.ts.txt`, a faithful copy of `tests/navigation/deep-links.spec.ts`, wrapped, `.txt`.
- Run: `npx mobilewright test tests/navigation --workers=2`, both phones. Expected: 6 passed.
- Facts: `links.item(101)` = `brewstop://item/101` (masala chai id 101, `src/data/menu.ts`; `src/utils/deeplinks.ts`);
  `getForegroundApp(): Promise<AppInfo>` (`@mobilewright/core` device.d.ts); `navigator.open` answers the iPhone's
  "Open in 'Brew Stop'?" prompt (`src/utils/navigator.ts`, VERIFIED known issues); `startWithCart` uses `links.cart`.

## TODO(verify)

- Trim the terminal to 8 lines.
