# 14.1 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, about 4 min), `length="precise"`. No phones, no IDE segment.
- The Help screen drawn in scenes 2 and 10 is `demo-app/src/screens/HelpScreen.tsx`: native `help-back` and
  `help-title` above a `react-native-webview` WebView (inline HTML) with `#help-heading`, two `<details>` FAQs,
  `#fb-name`, `#fb-topic` (select), `#fb-message`, `#fb-send`, `#thanks`. Labels in the scenes must match those IDs.
- Facts used and where they come from:
  - Platform requirements (Android debuggable build, iOS `get-task-allow`, i.e. development or simulator builds):
    mobilewright.dev/docs/guides/webviews (1.0.1 docs) and `node_modules/mobilewright/README.md` ("a debug/development build").
  - "Even in a release build" on Android: docs/VERIFIED.md known issue 7 ("Release builds do expose the web view for
    testing on Android (`webviewDebuggingEnabled`)").
  - Web `getByTestId` on the page reads `data-testid`: the HTML sets `data-testid="fb-name"` etc.
- Check every label CourseSmith draws: it must say "WKWebView" / "Android System WebView", never "Chrome" or "Safari".

## TODO(verify)

- Scene 6 says the iOS build is a development/simulator build. The course's iOS build is a simulator build, which
  passed both help tests (VERIFIED.md). Whether a release-configured *simulator* build still exposes the WebView on
  iOS was not separately tested; the narration only claims what the docs say.
- Scene 8: confirm on device that `page.getByTestId('fb-name')` (web) resolves via `data-testid` in Mobilewright's
  injected engine (Playwright's default `testIdAttribute`). Lecture 14.3 uses it; if it fails, drop the sentence
  "Inside, it's the web page's data dash test ID attribute" and the matching line in 14.3.
