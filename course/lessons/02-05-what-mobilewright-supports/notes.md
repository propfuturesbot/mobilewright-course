# 2.5 sources and checks (concept lecture, no recording)

- Framework table (native, React Native/Expo, Flutter "must be a debug build for full support", .NET MAUI, Kotlin
  Multiplatform "iOS Compose Multiplatform support in progress", Cordova/Capacitor "WebView content accessible via native
  accessibility tree", NativeScript): node_modules/mobilewright/README.md and @mobilewright/test/README.md, "Framework Support".
- WebViews: `screen.getByWebView().page()` with Playwright-style locators, "in a debug/development build": README "WebViews".
  docs/VERIFIED.md: release builds expose the web view on Android with `webviewDebuggingEnabled`; Android WebView tests are
  `fixme` (known issue 9). The lecture says "usually in a debug or development build" and defers details to section 14.
- React Native `testID` -> iOS accessibility identifier / Android resource-id: docs/ARCHITECTURE.md "Cross-platform strategy".

## TODO(verify)
- Scene 5 says Flutter "still describes the screen to the accessibility tree". That is how Flutter's semantics work in
  general; the Mobilewright docs only say "debug build for full support" and do not explain why. Brew Stop has no Flutter
  build, so nothing here was run on a device.
