# 22.2 notes for the recording lane

- **Prerequisite:** `@mobilewright/cli` installed globally (22.1). Both phones online.
- **File shown:** `signin.sh` (language `bash`): the commands typed during the lecture, one block per step. It is
  never executed as a whole; each run below is one recording.
- **Runs, in this order, nothing in between** (the later ones use `"app": "keep"`):
  `launch` (records Android; the lane resets the app first, so it starts on the sign-in screen),
  `snap1` (terminal only), `act` (records Android: fill, fill, tap), `snap2` (terminal only).
- **Still:** `public/22-02/android-login.png` comes from the `launch` recording.
- Facts from Mobilewright 1.0.1's README ("Mobilewright CLI"): `--device <id> launch <app>`, the CLI remembers the
  device, `snapshot` prints lines like `- textfield "Email" [ref=e7]`, `fill <ref> "<text>"`, `tap <ref>`,
  "References can change as the screen changes. Read the fresh snapshot after each action".
  Package name `com.mwcourse.brewstop` (from the 1.2 session).

## TODO(verify) — must be done before recording

- **The refs `e7`, `e8`, `e9` are placeholders** (the README's own example numbers). Run `snap1` once, read the real
  refs for the email field, the password field and the Sign in button, then update `signin.sh` lines 8-10, the
  `act` recording's `cmd`, the marks in `l10_why`/`stale`, and the narration ("fill e7 ... tap e9"). The welcome
  banner and the Remember-me switch will shift the numbers.
- The Android device id (placeholder `emulator-5554`) from `mobilewright-cli devices`. If it changes, line 2 must stay
  68 characters or fewer (it is exactly 68 now).
- Whether `fill` needs the field focused first, and whether the menu appears before `tap` returns (the `act` clip
  should end on the menu).
- The `stale` narration says an old ref would tap something else "or fail". Check what really happens with
  `mobilewright-cli tap e9` on the menu screen (don't record it; just make the sentence true).
- All terminal blocks are placeholders; the lane replaces them.
