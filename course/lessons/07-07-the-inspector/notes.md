# 7.7 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/07-07-code/spec.json`.
- **Not device-verified yet** (VERIFIED.md has no section 7 lesson runs). TODO(verify): run the test once.
- **Render blocker:** test.spec.ts is 20 lines after wrapping; CodeWalk fits at most 16 lines when a
  terminal is shown (see 6.3 notes).
- **Renderer question:** steps `inspect`, `pick`, `strategies`, `row_pick`, `dup` show browser screenshots of
  the Inspector in the phone panel as one `{"label": "INSPECTOR", "src": ...}` (same question as 6.6). The
  Inspector part comes before any code is typed (showLines 0), so the editor is empty for ~2 minutes.
  If that looks wrong, an owner may prefer a screen recording of the Inspector cut in here.
- Stills to capture (browser): `07-07/inspector-start.png` (device picker), `inspector-bakery.png` (iPhone,
  menu, Bakery filter selected), `inspector-strategies.png` (Locator Strategies + Properties for Bakery),
  `inspector-row.png` (Cinnamon Roll row selected, `menu-item-205`), phone stills `ios-item.png` / `android-item.png` (Cinnamon Roll screen, $3.00), `inspector-dup.png` (Android, grey
  "Bakery" caption selected, `dup` marker with its tooltip).
- Phone state for the Inspector part: signed in, menu showing, Bakery filter on (Cinnamon Roll visible).
  For the test run: app on the sign-in screen.
- Data: Cinnamon Roll id 205, price $3.00; 12 bakery items (`demo-app/src/data.ts`).
- Confirmed as strings in the installed inspector (`node_modules/@mobilewright/inspector`): "Select a device",
  "Locator Strategies", "Properties", "Refresh", "Auto-refresh", the `dup` marker with "Multiple elements share
  this locator", `.nth(` suggestions, and a `--port` option.
- TODO(verify): the inspect terminal output (address line and port) is a placeholder.
- TODO(verify): the recommended order for Bakery is exactly testId, role + name "Show Bakery", label.
- TODO(verify): on Android the row's grey "Bakery" caption is pickable with a `text` role suggestion + `.nth`;
  on iOS it is absent (row hides inner text).
