# 9.5 notes for the recording lane

- Type: demo. Opener + IDE segment (`video/lectures/09-05-code/spec.json`). One test.
- Start: app on the empty sign-in form (no error drawn).
- Stills: `09-05/ios-login.png`/`android-login.png`, `ios-error.png`/`android-error.png` ("Wrong email or password"),
  `ios-menu.png`/`android-menu.png`.
- Second run is NOT a failure: it is a "typo" run that must PASS. In a broken copy, replace
  `  await expect(error).toBeHidden();` with `  await expect(screen.getByTestId('login-eror')).toBeHidden();`
  (line 7 only) and record it as `09-05/typo-ios-t.mp4` / `typo-android-t.mp4`; its terminal goes in
  `terminal.typo`. `lecture.py`'s Break handling only knows pass/fail, so this run needs recording by hand (or the
  spec's `typo` run can reuse the pass videos: the phones look identical).
- TODO(verify): the typo run passing on both phones. Expected from the source: `toBeHidden` is `!isVisible()` in
  `node_modules/@mobilewright/core/dist/expect.js`, and a missing element is not visible.
- Fact source for "every other assertion fails loudly ... no matching element was found": `assertText` /
  `assertStringMatch` / `_resolveState` in the same file (message: `Expected element to have text "...", but no
  matching element was found`). Not run on a device; narrated only, nothing typed.
- Code: re-wrapped to 68 chars only. Same title.
