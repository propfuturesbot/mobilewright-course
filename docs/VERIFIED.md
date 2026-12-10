# What has been verified

Last updated 2026-12-09. Mobilewright 1.0.1. Android: Pixel 8 emulator, Android 16
(API 36, `google_apis` arm64), headless, on an Apple-silicon Mac. iOS: iPhone 18 Pro
simulator, iOS 27.2, with AutoFill Passwords turned off by `npm run setup:ios-simulator`.

`pass` means it passed in a full-suite run (Android: two runs in a row; iOS: one run). `fixme` means the test is
marked `test.fixme` for that platform with a reason (see Known issues). `not run`
means no phone of that platform has run it.

## Tests

| Test | Android | iOS |
| --- | --- | --- |
| auth/first-launch › the welcome banner shows once, then never again | pass | pass |
| auth/login › a customer signs in and sees the menu | pass | pass |
| auth/login › a wrong password shows an error and stays on the form | pass | pass |
| auth/login › a locked account cannot sign in | pass | pass |
| auth/login › the button stays off until both fields are filled | pass | pass |
| cart/order › a customer orders a drink from the menu | pass | pass |
| cart/order › changing the quantity changes the total | pass | pass |
| cart/order › taking the last one out removes the line | pass | pass |
| cart/order › cancelling the confirmation keeps the cart | pass | pass |
| cart/order › the same drink in two sizes makes two lines | pass | fail (once, see Known issues) |
| cart/order › the cart tab shows how many items are in it | pass | pass |
| help/help-webview › the page loads inside the app | fixme | pass |
| help/help-webview › sending feedback reaches the app | fixme | pass |
| menu/menu › shows the whole menu | pass | pass |
| menu/menu › search narrows the list | pass | pass |
| menu/menu › a search with no match says so | pass | pass |
| menu/menu › a category filter shows only that category | pass | pass |
| menu/menu › the last item can be reached by scrolling | pass | pass |
| menu/menu › a long press marks a favourite | pass | pass |
| navigation/deep-links › a link opens one drink | pass | pass |
| navigation/deep-links › a link fills the cart | pass | pass |
| navigation/deep-links › the link opens our app, not another one | pass | pass |
| settings/settings › shows who is signed in | pass | pass |
| settings/settings › a new display name shows on the menu | pass | pass |
| settings/settings › switches turn on and off | pass | pass |
| settings/settings › signing out returns to the sign-in form | pass | pass |
| settings/settings › cancelling sign-out stays signed in | pass | pass |
| stores/nearest-store › tokyo → Brew Stop Shibuya | fixme | pass |
| stores/nearest-store › london → Brew Stop Covent Garden | fixme | pass |
| stores/nearest-store › bengaluru → Brew Stop Indiranagar | fixme | pass |
| stores/nearest-store › reykjavik → Brew Stop Covent Garden | fixme | pass |

Android totals: 25 pass, 6 fixme, 0 fail (two full runs in a row after a cold boot).
The two help tests pass when run alone; see Known issue 9. Course lessons (`course/lessons`), CI
workflows, cloud providers, Allure and Datadog: not run yet.

## Lessons (course/lessons)

All 45 lesson tests in sections 6, 8, 9 and lessons 6.2, 9.2 and 13.4 were run on both phones on 2026-12-09.
Android: 43 passed, 2 failed (13.4 geolocation: the Android emulator issue below; 8.8: a run collision, passed on rerun).
iOS: 44 passed, 1 failed (8.8: fixed, see below). After the fixes, every lesson passes on both phones except
13.4 on Android. Lesson 8.8 then passed twice in a row on both phones.

## Known issues

- **iPhone: "Save Password?" sheet.** After any successful sign-in iOS offers to save the password. While the sheet
  is up the app is missing from the accessibility tree, so every next step fails with "no matching element". Fixed in
  two ways: `npm run setup:ios-simulator` turns AutoFill off on a simulator, and `LoginScreen.dismissSavePasswordIfShown`
  taps "Not Now" (for cloud iPhones, which cannot be configured). Both were proven: with AutoFill on, the framework's
  sign-in test passed 4 of 4; the plain lesson file failed 2 of 3, as expected.
- **iPhone: "Open in 'Brew Stop'?" prompt.** A deep link opened from outside the app asks this. Until someone taps
  Open, the app stays in the background, and every later test fails in about 1 ms with "launchApp: timed out waiting
  ... to be in foreground", even in later runs. `src/utils/navigator.ts` taps Open; framework rule C3 forbids
  `device.openUrl` anywhere else. A prompt left on screen is cleared by restarting the simulator.
- **iPhone: React Native text is reported twice.** Every Text appears twice in the element tree, even with
  `getByRole('text')`. Counting text gives double on iOS. Count something else (lesson 8.8 reads the Cart tab).
- **Two test runs at once break each other.** Two `mobilewright test` processes on one Mac (even on different phones)
  fail with "WebSocket connection closed (code=1006)". Use one process with `--workers=2`.
- **iPhone: "the same drink in two sizes" failed once** with "Element not scrolled into view after 10 swipes" on the
  second Latte. Not yet reproduced or explained.


1. **Android reports an alert's title as empty.** For a React Native `Alert`,
   `dialog.title()` returns `""` on Android; `message()` and `buttons()` are correct
   (buttons come back upper-cased: `["CANCEL", "PLACE ORDER"]`). Tests assert the
   message, not the title.

2. **`device.setGeolocation` does not reach the app on the local API 36 emulator.**
   The call returns success, but the emulator reports no location and the app waits
   forever. `adb emu geo fix` did not help either. Android's own test provider does set
   a location (`adb shell appops set com.android.shell android:mock_location allow`,
   then `adb shell cmd location providers add-test-provider gps` and
   `set-test-provider-location gps --location <lat>,<lon>`), but the app's request for
   a fresh fix still did not resolve. The geolocation tests are `fixme` on Android until
   this works. Next things to try: an API 35 image (what CI uses), a
   `google_apis_playstore` image, a windowed emulator.

3. **"Location Accuracy" prompt (fixed in the app).** Asking for a position made Android
   show Google's "turn on Location Accuracy" dialog, which is not a permission prompt and
   blocked the screen. The app now passes `mayShowUserSettingsDialog: false` to
   `getCurrentPositionAsync`.

4. **Pressing Back right after a tap can lose the tap (fixed in the flow).**
   `OrderFlow.addFromMenu` pressed Android's Back immediately after "Add to cart". The
   screen closed before React Native handled the tap, so one add in two was lost. The
   flow now waits for the "Added …" confirmation before going back. Rule: wait for the
   result of an action before leaving the screen.

5. **The default long press is too short for React Native (fixed in the screen object).**
   `longPress()` with no duration was treated as a tap on Android (React Native needs
   500 ms). `MenuScreen.toggleFavorite` holds for 1000 ms.

6. **The Android keyboard opens after `fill()` returns (fixed in the app and the screen
   objects).** `keyboard.isVisible()` was false right after `fill()`, so hiding it did
   nothing; it then opened and covered the tab bar, and the next tab tap was lost. The
   app's Save button now dismisses the keyboard (as real forms do), and `TabBar.open`
   hides an open keyboard before tapping.

7. **`getByWebView({ testId })` finds nothing on Android with react-native-webview.**
   The `testID` lands on the wrapper view, not on the `android.webkit.WebView`.
   `HelpScreen.page()` uses `getByWebView().first()` because the screen has one web view.
   Release builds do expose the web view for testing on Android (`webviewDebuggingEnabled`).

8. **Web locators have no `selectOption()` at run time.** The type (Playwright's
   `Locator`) allows it, so it compiles, but Mobilewright 1.0.1 throws
   "selectOption is not a function". The feedback test leaves the `<select>` at its
   default.

9. **A second web-view session in one run hangs, and can freeze the emulator.** The
   first `getByWebView().page()` in a run works. The next one, in a later test, hangs in
   mobilecli's `device.webview.list` call for 60 s; the following tests then fail with
   "WebSocket connection closed" or a `device.dump.ui` timeout, and twice the emulator
   stopped answering adb until it was killed and cold-booted. Each help test passes when
   run alone, and the first full run after a cold boot passed both. The help tests are
   `fixme` on Android until this is fixed upstream; report it to mobile-next with the
   repro `npx mobilewright test tests/help --project=android --repeat-each=3`.
10. **One worker cannot run both phones: the second platform is never allocated.** With
    `workers: 1` (the `defineConfig` default) and the `ios` and `android` projects, the iOS
    test runs and passes, then the Android test waits for a device until
    `use.allocationTimeout` (15 minutes) and fails with "device allocation timed out". The
    same command with `--workers=2` passes in about 13 s (checked 2026-12-09, Mobilewright
    1.0.1, iPhone 18 Pro simulator + Pixel 8 API 36 emulator, with no other mobilecli
    process running). So: whenever a run covers both projects, use `--workers=2` (or set
    `workers` to the number of phones in the config); a run with `--project=ios` or
    `--project=android` is fine with one worker. Repro:
    `npx mobilewright test course/lessons/01-01-one-test-two-phones --workers=1`.
    The reverse is fine: two workers sharing ONE phone (`tests/auth --project=android
    --workers=2`, two files) passed; the second worker waits for the phone (5 passed in 32 s,
    2026-12-09). So the local default of 2 workers is safe for single-phone CI jobs too.
11. **Mobile MCP leaves a `mobilecli daemon` running that can block the test runner.**
    After an agent session with `@mobilenext/mobile-mcp`, the next `mobilewright test`
    could not allocate the Android emulator. Stopping the leftover process
    (`pkill -f mobilecli-darwin`) fixed it. Close the agent session before running tests.
