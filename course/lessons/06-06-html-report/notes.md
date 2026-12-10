# 6.6 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/06-06-code/spec.json`.
- **Render blocker:** test.spec.ts is 19 lines after wrapping; CodeWalk fits at most 16 lines when a
  terminal is shown (see 6.3 notes).
- **Renderer question:** steps `show_report`, `filter`, `steps`, `shot` put browser screenshots of the HTML
  report in the phone panel as a single `{"label": "REPORT", "src": ...}`. CodeWalk is built for phone
  frames; check how one wide image renders there, or add a browser panel. Stills to capture after run 1:
  `06-06/report-totals.png` (report home, 2 passed / 2 failed), `report-filter-android.png` (Failed tab +
  `p:android` in search), `report-steps.png` (the failed Android test: error and step list, password step
  masked), `report-screenshot.png` (attachments: failure screenshot of the menu).
- The old script opened with the test already broken; here the break is an `edit` step on screen.
  Break: `what would you like?` -> `what can I get you?` (line 9). Then fixed and re-run (`pass`).
- App starts on the sign-in screen.
- `run_fail` waits for both phones; the terminal output is a placeholder (replace with real output).
- Config facts (from `mobilewright.config.ts`): html reporter on by default (`open: 'never'`), screenshots
  only on failure, element tree on failure (`viewTree: 'on-failure'`).
- TODO(verify): report folder name `mobilewright-report`; `show-report` serving message and port;
  the search box accepts `p:android` and `s:passed` (Playwright report syntax); the masked password step
  shows no password (and how: stars or a placeholder; narration says only "it doesn't show the password");
  the failure screenshot and the element tree both appear under attachments; clicking a step shows its
  source line. These come from the unverified old script.
