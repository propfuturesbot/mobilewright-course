# 16.1 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, ~4 min). No IDE segment, no device run.
- First lecture of Section 16 and of Part 4: scene 1 says "Welcome to section 16".
- The "about thirty" figure: `grep -rl "'login-submit'" course/lessons --include='*.spec.ts' | wc -l`
  returned 29 before Section 16 was written, 32 after (16.2, 16.3 and 16.5 type it too).
  In `src/` and `tests/` it appears once: `src/screens/login.screen.ts`. Lecture 16.2 runs this count on screen.
- The rename `login-submit` -> `login-button` is hypothetical (scene 2 says "picture"); the app was not changed.
- Example problems in scene 5 are real ones from this repo: the test password lives in `src/config/env.ts`,
  prices in `src/data/menu.ts`, and the iPhone "Save Password?" sheet in `LoginScreen.dismissSavePasswordIfShown`
  (docs/VERIFIED.md).
- Ends on the next-lecture scene; no "Thanks for watching" (CourseSmith's closing card says it).

## TODO(verify)

- Re-run the count before export; if the lesson count has moved far from 30, change "About thirty" in scene 3
  and the bar in the chart.
