# 21.5 notes for the recording lane

- **Two real agent sessions**, one after the other: `text` (element list only) and `pixels` (screenshots only).
  Android only. The lane clears Brew Stop's data and launches it before each, so both start on the sign-in screen.
- Each session's `allowedTools` leaves out the other way of seeing the screen and leaves out
  `mobile_batch_commands` (a batch can end with an element list, which would spoil session B).
- **Still:** `public/21-05/android-login.png`: capture by hand or take the first frame of `text-android.mp4`.
- Facts used: Mobile MCP 1.0.21 shrinks screenshots to at most 1024 px on the long side by default
  (`DEFAULT_SCREENSHOT_MAX_SIZE` in `lib/server.js`), and its screenshot tool's own description tells the agent to
  list elements instead when it needs to press an element. Latte = `menu-item-5`, $4.00 (`demo-app/src/data.ts`).
- Nothing on screen claims which session is cheaper: the narration says "compare the two last lines yourself".

## TODO(verify)

- After recording, put the real numbers in the narration of `run_text`, `run_pixels` and `compare` (turns, seconds,
  dollars from the lane's last terminal line of each session), and say plainly which was cheaper. If the screenshot
  session turns out cheaper on this small screen, say so: the lecture's point (test IDs, refs vs positions) stands.
- What session B actually said about the test ID (it might guess `menu-item-5` from the repo if it reads files: the
  allowedTools give it no file tools, check it didn't get them some other way).
- Whether session B managed to sign in at all by tapping positions. If it failed, that is the result: keep it,
  and say so honestly in `run_pixels`.
- Replace `terminal.text` and `terminal.pixels` (the lane does).
