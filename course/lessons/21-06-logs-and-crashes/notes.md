# 21.6 notes for the recording lane

- **Real agent session** (AGENT, Android only), starting on the sign-in screen (the lane clears data and launches).
- **Before the AGENT run, delete `log-notes.md` from this folder.** The committed file is a draft of the expected
  report, so the IDE spec builds; the session writes the real one.
- **Still:** `public/21-06/android-login.png`: capture by hand or use the first frame of `agent-android.mp4`.
- Facts from Mobile MCP 1.0.21's own tool descriptions (`lib/server.js` in the npx cache):
  `mobile_get_device_logs` reads logcat / the iOS unified log, "only logs emitted after the call starts are
  captured", stops after `limit` entries or 30 s of silence, filters `key=value` on pid, process, tag, level,
  subsystem, category, message. `mobile_list_crashes` / `mobile_get_crash` read crash reports.
  `mobile_batch_commands` can run any tool as a step, in sequence.
- Why the prompt spells out the batch: without it the agent would likely start the log call after the sign-in had
  already happened and capture nothing. The narration says "I tell it when to start listening".
- Brew Stop writes no logs of its own (no `console.*` in `demo-app/src`) and has no crash path, so the expected
  verdict is "working as designed". That's the honest outcome and the lecture is built around it.

## TODO(verify)

- The real session: did it batch the tap and the log call as asked? How long did the log call wait (up to 30 s of
  silence)? Adjust the `agent` narration.
- What `mobile_get_device_logs` returned with `process=com.mwcourse.brewstop` on Android (empty? system lines?), and
  whether `mobile_list_crashes` works on the Android emulator (it may only support iOS, or return an error). If a
  tool errors, keep it and say so in the narration: that is 21.8's point.
- Re-time the `type` steps, marks (exact substrings) and narration to the real `log-notes.md`.
- `terminal["agent-prompt"]` in the spec is a shortened paraphrase of the prompt. `record.py` only writes that key
  when it is missing (`setdefault`), so delete it before recording to show the real prompt (first 7 wrapped lines),
  or keep the paraphrase if it still matches what the narration reads out.


## Recorded 2026-12-10

- AGENT real (11 turns, 68 s): batched tap + get_device_logs; logs had 2 FrameTracker lines (keyboard animation), no crashes; verdict working as designed.
