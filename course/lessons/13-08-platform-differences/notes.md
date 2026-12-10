# 13.8 notes

- Type: concept. CourseSmith only (`concept.md`, 10 scenes, about 5 minutes). Last scene names 14.1
  "What a WebView is, and why native locators are not enough". The concept card says "Thanks for watching".
- Every row comes from this repo:
  - Back button: lesson 8.7 (`screen.goBack()` on Android, `item-back` on iPhone).
  - "Open in 'Brew Stop'?", "Save Password?" sheet, React Native text reported twice on iOS: docs/VERIFIED.md
    known issues; src/utils/navigator.ts; `LoginScreen.dismissSavePasswordIfShown`; framework rule C3
    (tools/check-framework.mjs).
  - Empty alert title and upper-case buttons on Android: VERIFIED.md known issue 1; `dialog.tap` is
    case-insensitive (core dialog.d.ts).
  - `app.clearData()`: works on Android and iOS simulators, throws on real iOS (core app.d.ts; tests/auth/first-launch).
  - `setGeolocation` did not reach the app on the local API 36 emulator: VERIFIED.md known issue 2; tests/stores
    fixme. Cloud provider support for geolocation: not verified (COURSE.md lists it as open), so the script only
    says "check your provider supports it".
  - iOS simulators only on macOS; Windows runs iOS in the cloud: COURSE.md "Mac and Windows"; real iPhones need a
    signed .ipa: src/config/targets.ts.
- Deliberately NOT in the table (unverified): rotation and fold behaviour per platform (13.6/13.7 are TODO(verify)).
  TODO(verify): once 13.6 has run on both phones, add a rotation row to scene 6 if the platforms differ.
- Not mentioned to avoid forward claims: the Android WebView `getByWebView({ testId })` issue (VERIFIED.md known
  issue 7) belongs to section 14.
