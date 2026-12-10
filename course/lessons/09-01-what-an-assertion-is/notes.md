# 9.1 notes for production

- Type: concept. CourseSmith only (`concept.md`, length "precise"), no IDE segment, no phones, no recording.
- First lecture of section 9, so scene 1 says "Welcome to section 9". Previous lecture: 8.9 (coordinates).
- Per the 2026-12-09 rule change, the last scene ends on the "what comes next" sentence and does NOT say "Thanks for
  watching": CourseSmith's own closing card says it. Next lecture: 9.2 "Auto-waiting: why we never write sleep".
- Label check after generation: the code-like card in scene 5 must read "expect the menu title to have the text Hi
  Demo" (or `expect(screen.getByTestId('menu-title')).toHaveText(...)`), never another framework's API. No version
  numbers on screen.
- Facts used: screen assertions retry until true or until the timeout (5 s default, stated in 9.2, not here); the
  report shows expected vs received (seen in 1.1's failing run).
