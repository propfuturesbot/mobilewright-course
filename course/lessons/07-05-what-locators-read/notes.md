# 7.5 notes (concept lecture, CourseSmith only)

- `length="precise"`, about 5.5 minutes, 11 scenes. Ends on the "what comes next" sentence (scene 11); no
  "Thanks for watching" line (CourseSmith's closing card says it).
- Scene 9 must show the table exactly as in the old script.md ("The table (on screen)"). Check every cell
  after `get_script`; CourseSmith tends to invent labels.
- Checked against the 1.0.1 source (`node_modules/@mobilewright/core/dist/query-engine.js`), not a device:
  testId matches identifier / resourceId and accepts the `<package>:id/<name>` suffix; `getByText` reads
  text, then label, then value; role names come from the label first (then text); ROLE_TYPE_MAP has `tab`,
  `link`, `alert`, `checkbox`, `radio`.
- TODO(verify) on a device (before recording): the Espresso puzzle itself, i.e. `getByText('Espresso')`
  finds the row's text on Android and nothing on iOS; `getByLabel('Espresso, $3.00')` finds the row on both;
  `getByText('Espresso', { exact: false })` matches two elements on Android. VERIFIED.md also says iOS
  reports every React Native Text twice; for the menu row (accessible button) the inner text should be hidden.
- TODO(verify): "iPhone has tabs, links and alerts; Android has checkboxes and radio buttons" is from COURSE.md
  and the old script; the source map lists all roles for both, so this is about which native types each
  platform actually reports.
- Espresso price: $3.00 (data.ts: coffee base 3.00, index 0).
