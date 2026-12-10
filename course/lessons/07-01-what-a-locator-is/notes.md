# 7.1 notes (concept lecture, CourseSmith only)

- `length="precise"`. First lecture of section 7: scene 1 says "Welcome to section seven".
- Ends on the "what comes next" sentence (scene 9). No "Thanks for watching" line: CourseSmith's closing
  card says it.
- Code drawn in scene 3: `const signIn = screen.getByTestId('login-submit')` (from the old exercise).
- Facts from the old script (lesson marked "Device-verified: no"):
  - a locator is resolved on use (tap, fill, expect), not when written;
  - it is re-resolved on every use and every assertion retry, so no "stale element";
  - actions wait for visible, enabled, stable;
  - when several elements match, an action uses the first match without an error.
- "An action uses the first match, no error": confirmed in the installed 1.0.1 source
  (`node_modules/@mobilewright/core/dist/locator.js` takes `queryAll(...)[0]`), not yet seen on a device.
  TODO(verify) on a device during 7.6's recording (7.6 relies on it too).
- "Retries for three seconds" in scene 5 is an illustration, not the configured timeout (5 s locally).
