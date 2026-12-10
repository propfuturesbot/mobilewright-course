# 21.4 notes for the recording lane

- **Real agent session** (`"cmd": "AGENT"`, Android only). The lane clears Brew Stop's data and launches it, so the
  session starts on the sign-in screen with the welcome banner. Both phones must be online (lane rule), but only
  Android is recorded.
- **Before the AGENT run, delete `menu-notes.md` from this folder.** The file in the repo is a draft of what the
  agent is expected to write, so the IDE spec builds and the checker passes. The session writes the real one; the
  IDE segment then shows the real file.
- **Still:** `public/21-04/android-login.png` (the sign-in screen) is not produced by an AGENT run. Capture it by
  hand (`adb exec-out screencap -p`) right after the lane launches the app, or take the first frame of
  `agent-android.mp4`.
- The prompt does not contain the password: the agent reads the demo account from the hint on the sign-in screen
  (`login-hint`: "Demo account: demo@brewstop.app / coffee123"), as it can see in the element list. The narration
  says this; check it held.
- Draft facts (from `demo-app/src/data.ts` and the 1.2 session's real element list): title "Hi Demo, what would you
  like?", filters All/Coffee/Tea/Bakery, "40 items", Espresso $3.00 ... Latte $4.00, ids `menu-item-1..5`.

## TODO(verify)

- After recording, re-time the `type` steps to the real file: `showLines`/`typeFrom`, the `l15_why` marks (they must
  be exact substrings), the `review` focus, and the narration of each `type` step (it describes the draft).
- The narration of the `agent` step names the expected tool calls in general terms (devices, element list, type,
  tap, element list, write). Adjust to the real session (it may use `mobile_batch_commands`, as in 1.2).
- Replace `terminal.agent` (the lane does) and check the turns / seconds / cost line it adds.
- The "no test ID" section: the draft says only the inner texts. Use whatever the agent really reported, and check
  it against the element list.
- `terminal["agent-prompt"]` in the spec is a shortened paraphrase of the prompt. `record.py` only writes that key
  when it is missing (`setdefault`), so delete it before recording to show the real prompt (first 7 wrapped lines),
  or keep the paraphrase if it still matches what the narration reads out.


## Recorded 2026-12-10

- AGENT real (9 turns, 38 s): it dismissed the welcome banner first. menu-notes.md 44 lines; review step uses android-end.png and narrates the search box: notes say 'Search the menu' (accessibilityLabel) while the phone shows 'Search drinks and bakes' (placeholder).
