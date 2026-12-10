# 6.4 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/06-04-code/spec.json`.
- **Render blocker:** test.spec.ts is 24 lines after wrapping; CodeWalk fits at most 16 lines when a
  terminal is shown. Needs a renderer change or an owner decision (see 6.3 notes).
- **Line numbers changed by the re-wrap.** The wrong-password test now starts on line 17 (was 14 in the
  old script). The narration and the `:17` command use 17. If the file changes again, update both.
- Runs to record, in order (one device lane, never two at once):
  1. `all`: `npx mobilewright test course/lessons/06-04-running-tests` (both phones).
  2. `file`: same with `/test.spec.ts`. No video planned (phones show stills); terminal only.
  3. `line`: `.../test.spec.ts:17` (both phones).
  4. `grep`: `course/lessons/06-04-running-tests -g "wrong password"` (both phones). The same footage as
     `line` would do; recorded separately only if cheap.
  5. `android`: `course/lessons/06-04-running-tests --project=android -g "wrong password"`. Android video only;
     the iPhone shows the `06-04/ios-login.png` still on purpose ("the iPhone just sits there").
  6. `list`: `... --list`. No phone moves; terminal only.
- The narration was changed from the old script: `-g` and `--project` runs keep the folder path, because
  `-g "wrong password"` alone also matches tests/auth/login.spec.ts and lessons 6.5, 6.6, 6.7 and 9.5
  ("five other files"; recount if lessons are added).
- Long commands (the `android` line is ~95 characters) may be clipped in the terminal panel; check the still.
- TODO(verify): the exact `--list` output format (`Listing tests:` / `Total: 6 tests in 1 file`, the
  `:line:column` and project prefixes) and whether a `:17` run shows the line in the result line.
  Terminal text is replaced by real output after recording.
- Project names `ios` and `android` come from `src/config/targets.ts` for the local target.
