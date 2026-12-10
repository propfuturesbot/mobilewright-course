# 22.4 notes for the recording lane

- **Prerequisite:** `@mobilewright/cli` installed globally (22.1), and the CLI already pointed at the Android
  emulator (22.2's `--device` call; the CLI remembers it). If in doubt, run
  `mobilewright-cli --device <android id> snapshot > /dev/null` once before this lecture.
- **File shown:** `check.sh` (language `bash`). Two checks: one true, one false on purpose.
- **Run `check`:** the lane resets the app, then the command signs in with the deep link
  `brewstop://login?as=demo` (`src/utils/deeplinks.ts`: `signedIn`) through `adb shell am start`, waits 3 s for the
  menu, then runs `bash check.sh`. Android is recorded so `public/22-04/android-menu.png` (the end frame) exists.
  The script itself always exits 0 (its last command is `echo`), so `expect: pass` holds even though the second
  check fails: the failure is shown by the printed exit code.
- Fact from Mobilewright 1.0.1's README: `mobilewright-cli expect visible --text "Welcome back"`.

## TODO(verify)

- **Exit codes:** that `expect visible` exits 0 when found and non-zero when not (placeholder shows 1), and what it
  prints in each case. The narration says "zero" and "not zero" only; keep it that way unless the real code
  matters.
- Whether `expect` waits/retries before failing (like `toBeVisible`) or checks once. If it waits, the second check
  takes a few seconds: mention it in `run_check`.
- COURSE.md also lists `expect text`. Only `expect visible --text` is in the README; it was left out of the lecture
  until `mobilewright-cli expect --help` confirms other forms.
- The terminal block is a placeholder; the lane replaces it.
