# 6.1 notes (concept lecture, CourseSmith only)

- `length="precise"`, whole lecture in CourseSmith. Ends on the "what comes next" sentence (scene 10);
  CourseSmith's closing card says "Thanks for watching". Do not add it to scene 10.
- Scene 1 says "Welcome to section six" (first lecture of the section). Never "welcome back".
- Scene 3 and 4 show the test from 1.1 / 6.2, exactly as in
  `course/lessons/06-02-your-first-test/test.spec.ts` (re-wrapped to 68 characters). Any code a scene
  draws must match that file character for character; check labels after `get_script`.
- Facts used: import from `@mobilewright/test`, `screen` fixture opens the app before the first line,
  `await` per step, `toHaveText` greeting "Hi Demo, what would you like?". All device-verified in 1.1 / 6.2.
- No phone recording needed.
- The old script.md listed "Device-verified: no"; nothing here depends on a device.
