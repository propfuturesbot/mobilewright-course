# 14.7 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, about 4 min), `length="precise"`. Ends on a "what's next" scene
  pointing to 15.1; CourseSmith's own closing card says the thanks line.
- Sources for every limit:
  - Scenes 3-4 (route, screenshots, toHaveScreenshot, dialogs, downloads, file choosers, multiple tabs/popups;
    same-origin frames only, cross-origin fails "with a clear error"; `toBeFocused` unreliable on Android System
    WebView): mobilewright.dev/docs/guides/webviews (the 1.0.1 docs). `page.frameLocator()` needs a selector:
    `node_modules/@mobilewright/core/dist/page.js` line 148.
  - Scene 6: docs/VERIFIED.md known issues 7 and 8; `src/screens/help.screen.ts` comments.
  - Scene 7: docs/VERIFIED.md known issue 9; `tests/help/help-webview.spec.ts` (`test.fixme(({ os }) => os === 'android', ...)`).
- Check CourseSmith labels: "toHaveScreenshot", "page.route", "frameLocator", "test.fixme" spelled exactly.

## TODO(verify)

- None new. If issue 9 is fixed upstream before recording (a full Android run passes both help tests), rewrite scene
  7 in the past tense and drop "keep to one WebView session per run" from scene 9.
- 2026-12-09: issue 9 was re-diagnosed (docs/VERIFIED.md issue 9): the hang comes from Google Messages' DevTools
  socket while Android has Messages frozen, not from "a second web-view session". Scenes 7 and 9 were rewritten to
  say so; re-render them. Note `tests/help/help-webview.spec.ts` still gives the old reason in its fixme text.
