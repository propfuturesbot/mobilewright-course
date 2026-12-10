# 9.3 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/09-03-code/spec.json`). One test.
- Start: app on the empty sign-in form. Settings defaults: Order updates ON, Marketing emails OFF.
- Stills: `09-03/ios-login.png`/`android-login.png` (button pale), `ios-email.png`/`android-email.png` (email only,
  button still pale), `ios-filled.png`/`android-filled.png` (button enabled), `ios-menu.png`/`android-menu.png`,
  `ios-settings.png`/`android-settings.png`, `ios-marketing.png`/`android-marketing.png` (Marketing on).
- Deliberate failure: `getByTestId('settings-order-updates'))` → `getByTestId('settings-marketing'))` (one place,
  line 20). The `- **Break:**` line in `script.md` was updated to this text, because the re-wrap moved
  `.toBeChecked()` onto its own line.
- Test title shortened to fit 68 chars: "the sign-in button and the settings switches are in the right state" →
  "the sign-in button and the switches are in the right state". Code otherwise only re-wrapped.
- Replace the `fail` terminal with the real output (the expected/received wording is a guess).
- Dropped as unverified: "on iPhone the label and the switch can be reported as separate elements".
