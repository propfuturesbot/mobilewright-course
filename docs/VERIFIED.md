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
  sign-in test passed 4 of 4; the plain lesson file failed 2 of 3, as expected. On 2026-12-09, with AutoFill on, lesson 15.5's
  plain test failed 13 of 20 iPhone runs, in streaks, and every retry right after a failure failed too (3 runs of
  `--repeat-each=5 --retries=1`).
- **iPhone: "Open in 'Brew Stop'?" prompt.** A deep link opened from outside the app asks this. Until someone taps
  Open, the app stays in the background, and every later test fails in about 1 ms with "launchApp: timed out waiting
  ... to be in foreground", even in later runs. `src/utils/navigator.ts` taps Open; framework rule C3 forbids
  `device.openUrl` anywhere else. A prompt left on screen is cleared by restarting the simulator.
- **iPhone: React Native text is reported twice.** Every Text appears twice in the element tree, even with
  `getByRole('text')`. Counting text gives double on iOS. Count something else (lesson 8.8 reads the Cart tab).
- **Two test runs at once break each other.** Two `mobilewright test` processes on one Mac (even on different phones)
  fail with "WebSocket connection closed (code=1006)". Use one process with `--workers=2`.
- **iPhone: "the same drink in two sizes" failed once** with "Element not scrolled into view after 10 swipes" on the
  second Latte. Reproduced and explained on 2026-12-09: see issue 12 (fixed in `MenuScreen`).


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

9. **Android: a web-view session hangs while Google Messages is frozen in the background.**
   (Re-diagnosed 2026-12-09; the earlier reading, "only the first web-view session in a run works", was wrong.)
   `getByWebView().page()` hangs in mobilecli's `device.webview.list` call for 60 s, the test fails with
   "WebSocket connection closed (code=1005)", and later tests can fail with "installApp timed out". The cause:
   the emulator's Google Messages app (`com.google.android.apps.messaging`) opens a DevTools socket
   (`@stetho_com.google.android.apps.messaging_devtools_remote`), and Android's cached-app freezer freezes
   Messages about 30 s after it goes to the background. mobilecli talks to every `*devtools_remote` socket while
   listing web views; a frozen process never answers, so the list never returns (during a hang the socket's
   connection count in `adb shell cat /proc/net/unix` climbed from 2 to 46). Proof: with Messages frozen
   (`dumpsys activity processes` shows `isFrozen=true`) the 14.3 lesson failed; right after
   `adb shell am force-stop com.google.android.apps.messaging`, 14.3, 14.4 and 14.5 passed **in one run** (three
   web-view sessions, 13 s). That also explains why "the first run after a cold boot" passed: Messages had not
   started yet. Workaround: force-stop Messages right before a web-view run (it restarts on its own later), or use
   an image without it. The help tests are still `fixme` on Android; report to mobile-next with this repro: freeze
   Messages (open it, press Home, wait 60 s), then `npx mobilewright test tests/help --project=android`.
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
12. **`scrollIntoViewIfNeeded()` does not wait, and "in view" means "on the phone's screen" (fixed in
    `MenuScreen`).** Three things, seen on the iPhone 18 Pro simulator on 2026-12-09 (16.2 failed 4 of 4 runs with
    "Element not scrolled into view after 10 swipes"; the cart-tab test failed 3 of 3):
    (a) it reads the tree once and, if the element is not there yet, swipes in its default direction (`up`) at
    once. Brew Stop's menu shows its title 0.7 s before the list, so the first swipes happened on an empty screen
    and the list then glided past the latte. (b) After a swipe an iOS list keeps gliding; the check runs 200 ms
    later, sees the row, returns, and the tap lands on a moving list, which only stops it (the tap is lost).
    (c) The check compares the row with the whole screen, so a row behind the search box or the tab bar counts as
    visible. Android passed every time (slower tree reads, short fling). Fixes: `MenuScreen.expectLoaded()` also
    waits for `menu-spinner` to be hidden, and `MenuScreen.openItem`/`toggleFavorite` scroll, wait until two
    reads give the same position, and nudge the row inside `menu-list` with a short slow `screen.swipe` if it
    stopped under the header or tab bar. This was the unexplained "same drink in two sizes" iPhone failure above.
13. **A file filter is a regular expression over the whole path (fixed in `package.json`).** `mobilewright test
    tests` also ran lesson files whose folder names contain "tests" (`06-04-running-tests`, `15-05-finding-flaky-tests`,
    `22-06-the-write-tests-skill`, ...): 74 tests instead of 62. `./tests` (or an absolute path) is resolved as a
    folder: 62 tests. The `test`, `test:ios`, `test:android`, `test:smoke` and `test:regression` scripts now use
    `./tests`.
14. **Foldable emulator: folding locks the outer screen, and `screenSize()` lags the hinge.** Checked 2026-12-09 on a
    `Pixel_9_Pro_Fold_API_36` AVD (device profile `pixel_9_pro_fold`, the installed `android-36;google_apis;arm64-v8a`
    image), Mobilewright 1.0.1. `device.setFoldState('folded')` works (2076x2152 -> 1080x2424), but Android's default
    "continue apps on fold" shows the lock screen with "Swipe up to continue" on the outer screen; the app is hidden
    until someone swipes. A swipe sent before that text is on screen is refused ("device refused MotionEvent
    ACTION_UP", 4 of 4); after `expect(getByText('Swipe up to continue')).toBeVisible()` it worked 4 of 4.
    `device.screenSize()` read right after `setFoldState` can still report the previous screen (seen once: "Expected
    1080 > 2076"); read it after the app is visible on the new screen. A run that fails while folded leaves the inner
    screen locked too (`adb shell wm dismiss-keyguard` clears it). The emulator's screen recording keeps going across
    the fold. Lesson 13.7 handles all of this.

15. **A mobilecli daemon started without `ANDROID_HOME` never sees the emulator.** Mobilewright starts one
    `mobilecli daemon` (`~/.mobilecli/daemon.sock`) and reuses it for 30 minutes. If the first command of the day ran
    in a shell without `source tools/env.sh` (no `ANDROID_HOME`), `npx mobilewright devices` lists only the iPhone,
    even after the env is set, while `adb devices` shows `emulator-5554 device`. `pkill -f mobilecli-darwin`, then
    run again from a shell with the env: both phones come back (checked 2026-12-10).
16. **CI and lesson workflows used the `tests` filter (fixed).** Issue 13 also applied to `.github/workflows/pr.yml`,
    `nightly.yml`, `cloud.yml` and the workflow files in lessons 28.3, 29.4, 29.5, 29.7, 29.8, 29.9 and 30.8: a
    `--shard=1/3 --list` run with `tests` listed lesson files (`test.spec.ts`, `greeting.spec.ts`, ...). They now use
    `./tests`; with it, the three shards list only `tests/` (checked 2026-12-10).
17. **`mobilewright-cli` (`@mobilewright/cli` 1.0.1) facts, checked 2026-12-10 on the Pixel 8 API 36 emulator.** The
    Android device ID is the AVD name, `Pixel_8_API_36` (`--device emulator-5554` fails: "device not found"). On Brew
    Stop's sign-in screen (welcome banner up) the refs are Email `e9`, Password `e10`, Sign in `e13`; on the menu `e13`
    is the "Bakery" filter text. Every action prints the Mobilewright code it ran ("### Ran Mobilewright code"), and
    `tap` also prints a fresh snapshot. `expect visible --text` waits up to 5000 ms (`--timeout`), prints `ok: visible`
    or "error: Expected element to be visible, but it was not", and exits 0 or 1. `mobilewright-cli install` writes
    only `.claude/skills/mobilewright-cli/SKILL.md` (plus an empty, git-ignored `.mobilewright-cli/`).
18. **`adb shell monkey -p com.mwcourse.brewstop -c android.intent.category.LAUNCHER 1` leaves the home screen up** on
    the API 36 emulator. `adb shell am start -W -n com.mwcourse.brewstop/.MainActivity` starts the app
    (`record.py`'s agent lane now uses it).
19. **A test that fails and then passes on its retry ends the run with exit code 0** and "1 flaky" (`CI=1`, retries 1,
    Android, 2026-12-10).
20. **No phone of the requested platform:** with the iPhone simulator shut down, `--project=ios` fails in 1 ms with
    `HTTP 503: {"error":"no device matches criteria {...}. No devices found."}`; the online Android emulator is not
    listed (2026-12-10).
21. **`claude mcp list` (Claude Code 2.1.332) shows a server from the project's `.mcp.json` as "⏸ Pending approval (run
    `claude` to approve)"** until someone approves it in an interactive session. `claude mcp add --scope project`
    writes `"type": "stdio"` and `"env": {}` as well. `claude -p --mcp-config .mcp.json` (the recording lane) needs no
    approval.
22. **This Mac's Xcode 27.2 has no `Simulator.app`** (nothing under `Contents/Developer/Applications`), so
    `open -a Simulator` fails with "Unable to find application named 'Simulator'". Simulators run headless; recordings
    use `xcrun simctl io <udid> recordVideo`. Lecture 3.3's `open -a Simulator` line is unverified here.
23. **`merge-reports --reporter html` writes to `playwright-report/`, not `mobilewright-report/`** (Mobilewright 1.0.1,
    2026-12-10). `npx mobilewright show-report` (no argument) then fails with "No report found at
    mobilewright-report", and nightly.yml's upload of `mobilewright-report/` found nothing. Setting
    `PLAYWRIGHT_HTML_OUTPUT_DIR=mobilewright-report` on the merge step writes it where show-report and the upload look
    (checked: two Android blob zips merged into one report with 6 tests). Lesson 29.10 and nightly.yml use it.
24. **TestingBot driver 0.8.0: `device.openUrl` fails on Android** with "WebDriverError: unknown error: ... Original
    error: URI and package arguments are required". The driver sends Appium's `mobile: deepLink` with only `url`
    (`dist/driver.js`, `openUrl`); UiAutomator2 also needs `package`. Every Android test that starts with a deep link
    (the Navigator) fails at once on TestingBot. On TestingBot's iOS simulator deep links work (2026-12-10).
25. **TestingBot driver 0.8.0: `device.setGeolocation` is "Method is not implemented"** on its iOS simulator, so the
    nearest-store tests fail there (the app reports no location). Local iPhone simulator: passes.
26. **TestingBot trial plan: 2 parallel sessions.** `MW_TARGET=testingbot npm run test:smoke` with the default 2 workers
    gave both sessions to Android workers; the iOS project never got a device and the run sat for 20+ minutes until it
    was stopped. With `MW_WORKERS=3` the driver prints "this run wants 3+ parallel VM sessions but the plan allows 2
    ... set workers: 2 (or fewer) ... or raise the test timeout" and the extra worker queues. A single project
    (`--project=ios`) with 2 workers ran fine: 6 tests, 5 passed, 1.6 min (2026-12-10).
27. **No `Simulator.app` on this Mac's Xcode 27.2** (issue 22): lecture 3.3 now teaches
    `xcrun simctl boot "<name>"` then `xcrun simctl bootstatus "<name>"`, which waits until the boot finishes (it
    printed "Finished" after 1 s on a warm boot, while the screen still showed the Apple logo for ~4 s more).
    Recorded with `xcrun simctl io <name> recordVideo`; tests need no window.
28. **`npx @mobilewright/cli@1.0.1` works without a global install** (checked 2026-12-10): the same output as
    `mobilewright-cli`, and it shares the device remembered in `.mobilewright-cli/`.
29. **Mobile Next Cloud (Hobby plan), 2026-12-10:** `MW_TARGET=mobilenext npm run test:smoke` ran the Android project
    only (no `IOS_IPA`) on real phones: 5 passed, 1 skipped (the tokyo `fixme` applies to every Android run), 1.8 min.
    The driver prints "Test run: https://app.mobilenext.ai/dashboard/test-results/<id>" at the start and uploads the
    results; that page lists the skipped test with a green dot under "5 passed".
30. **Sauce Labs without Enterprise:** every test fails in ~1 ms with `HTTP 503: POST /sessions failed: 403 Access
    API Not Available For Your Plan: The RDC Access API is available to enterprise plans only.` (2026-12-10).
31. **Datadog:** `npx @datadog/datadog-ci junit upload --service brew-stop-mobile-tests --tags platform:<os>
    test-results/junit.xml` (datadog-ci 5.30.0) uploads in under a second and syncs git metadata; the runs appear in
    CI/CD Optimization > Explorer within a few minutes (2026-12-10, five local uploads, 31 test runs).
32. **iOS text field: assert its content with `toHaveValue`, not `toHaveText`.** On the iPhone simulator a React
    Native TextInput reports its accessibility label as its text, so `toHaveText(name)` on the display-name field
    failed on iOS and passed on Android; `toHaveValue(name)` passed on both, 3 of 3 each (lesson 33.3, 2026-12-10).
33. **Allure:** `brew install allure` (2.46.2) with openjdk 17 works; allure-playwright 3.16.0 runs under
    @mobilewright/test 1.0.1, and `allure.feature/story/severity` plus `test.step` titles show in Behaviors and on
    the test page. Copying `allure-report/history` into `allure-results/history` before `allure generate` gives a
    2-run Trend (2026-12-10).
34. **Checkly:** @checkly/playwright-reporter 1.15.0 installs next to Mobilewright 1.0.1 (peer @playwright/test
    >=1.40) and uploads a run with CHECKLY_API_KEY / CHECKLY_ACCOUNT_ID set; it prints a summary table and a
    "Test Session" link (scratch copy, 2026-12-10).
35. **Recording an emulator's boot:** `adb shell screenrecord` fails until /sdcard is ready; `adb emu screenrecord
    start <file>` (host side) works as soon as the console answers, and captures the boot logo (2026-12-10).
36. **Recorded agent sessions picked up the recording Mac's own setup.** `claude -p` sessions in record.py loaded
    the user-level CLAUDE.md, permission rules and personal MCP servers (a memory server was called in three
    sessions, and Bash commands outside `--allowedTools` were allowed). record.py now adds `--setting-sources
    project --strict-mcp-config`; with them the personal MCP tools and hooks are gone (the user CLAUDE.md text is
    still read). Also: agents read lesson `notes.md`/`opener.md` and `git show HEAD:` drafts when they sit next to
    the task; for diagnosis lectures (32.3, 32.5) those files are moved out during the session.
37. **TestingBot driver 0.8.0, full iOS suite with 2 workers:** 11 passed, 20 failed. After the first real failure
    in a worker, most later tests failed within ~7 s with `unknown error: Missing parameter: appIdKey` (13x as
    ExpectError, 8x as WebDriverError). The 6-test smoke subset passed 5/6 the same day. Cause not confirmed
    (likely the session restart after a failure); report to TestingBot with this run (2026-12-10).
38. **CI, Android emulator (GitHub ubuntu-latest, API 35):** a slow CI emulator can show an "isn't responding"
    dialog and the Pixel launcher can freeze over the app. `npm run setup:android-emulator` (hide_error_dialogs=1,
    disable com.google.android.apps.nexuslauncher) before the tests fixed it (`anr_show_background` alone did not).
    Verified green on main and PR #3, run 48575944930 (2026-12-10): 5 passed, 1 skipped (nearest-store fixme).
39. **CI, iOS simulator (GitHub macos-latest):** a fresh simulator shows the save-password sheet after sign-in;
    `npm run setup:ios-simulator:ci` turns AutoFill off, retrying up to 3 times because the first connection to a
    cold simulator can drop (WebSocket 1006). Verified green on main and PR #3, run 48575944930: 6 passed.
40. **Android Studio Rabbit 3 (2026.2.3) on Windows, setup wizard (Standard):** installs Platform 37.0 (Android 17),
    not 36, and creates an AVD "Medium_Phone_API_37.0". Emulator 37.3.10 and Platform-Tools 37.0.3 come with it;
    Command-line Tools do not. API 36 (the course's phone) must be ticked in SDK Manager, and the Pixel 8 image
    picked as "API 36.0 Baklava" (the dropdown defaults to 37.2). Recorded 2026-12-10 on a Windows desktop.
41. **Docker (image built from mobile-next's Dockerfile, MOBILEWRIGHT_VERSION=1.0.1, arm64):**
    `ghcr.io/mobile-next/mobilewright` is not publicly pullable ("unauthorized", 2026-12-10). With the image's own
    entrypoint, every spec fails at load: "Playwright Test did not expect test.describe() to be called here" (the
    image's CLI and the repo's @playwright/test are two copies). `--entrypoint npx ... mobilewright test` (the repo's
    own CLI; node_modules installed on macOS) works: TestingBot Android @smoke, 2 workers, 52 s, 1 passed, 5 failed,
    the same failures as without Docker (openUrl, issue 24; resetGeolocation unsupported).
42. **cloud.yml with all provider secrets (run 48612913668, @smoke, 2026-12-10):** Mobile Next green (Android real
    device, 5 passed, 1 skipped, 1.5 min; report uploaded). Sauce Labs: every test 403 "Access API Not Available For
    Your Plan ... enterprise plans only". TestingBot (both projects, 2 workers): Android only sign-in passed (openUrl,
    issue 24), iOS tests failed in 3 ms and the job then hung until the 45-minute timeout cancelled it. Run each
    platform separately on TestingBot's free plan.
