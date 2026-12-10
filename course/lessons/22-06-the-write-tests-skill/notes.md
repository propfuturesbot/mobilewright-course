# 22.6 notes for the recording lane

Two IDE segments, played in order: `22-06-code` (the skill map, then the real agent session) and `22-06b-code`
(review of the file the agent wrote, then a run on both phones, then the outro).

- **Environment for the whole lecture:** export `BREWSTOP_EMAIL=demo@brewstop.app` and
  `BREWSTOP_PASSWORD=coffee123` in the shell that runs the lane. The agent's test reads them, and both the agent's
  verification runs and the `pass` recording need them. Without them, `greeting.spec.ts` fills `undefined` and fails
  (also in a plain `npm run test:lessons`; see TODO).
- **Before the AGENT run, delete `greeting.spec.ts` from this folder.** The committed file is a draft of what the
  skill should produce (so both specs build and the checker passes). The session writes the real one.
- **AGENT run:** Android only. The agent may run `npx mobilewright test ... --project=android` itself
  (`Bash(npx mobilewright test:*)` is allowed). That is fine: the lane runs one thing at a time. Expect a long
  session: exploring plus three test runs.
- **`skill-map.md`** is my one-page summary of `node_modules/mobilewright/skills/mobilewright-write-tests/SKILL.md`
  (Mobilewright 1.0.1): its 11 section titles, shortened. The narration says it's a map and quotes the skill's rules
  accurately (sections 4, 6, 7, 8, 9, 11). Plugin commands are from Mobilewright's README ("Write tests with a coding
  agent").
- **Stills:** `public/22-06/android-login.png` by hand (first frame of `agent-android.mp4`);
  `public/22-06b/{ios,android}-login.png` come from the `pass` recording.

## TODO(verify)

- After recording, replace `greeting.spec.ts` with the agent's real file, and re-time `22-06b-code`: the `type`
  steps' `showLines`/`typeFrom`, all marks (exact substrings), and the narration of each step. The draft assumes the
  agent used `process.env.BREWSTOP_EMAIL!` / `BREWSTOP_PASSWORD!`, `getByTestId`, `mask: true`, and asserted the
  greeting `menu-title`. If it chose differently (a `test.skip` when the variables are missing, `getByText`, another
  assertion), the review must describe what it really did.
- The `agent` narration names the skill's steps in order (read skill, find config, read existing tests, explore,
  write, run three times). Check each against the real tool calls; drop any it skipped and say so.
- Did it run the test three separate times or with `--repeat-each=3`? Either satisfies the skill; match the words.
- The `review` point about "Hi Demo" depending on the account stays only if the agent's assertion includes the name.
- Whether the lesson file should guard against missing variables (`test.skip(!email, ...)`) so `npm run
  test:lessons` doesn't fail on machines without them. If the agent didn't add it, leave the file as written (it's
  what the agent did) and mention the env vars in the course's setup notes.
- `terminal["agent-prompt"]` in the spec is a shortened paraphrase of the prompt. `record.py` only writes that key
  when it is missing (`setdefault`), so delete it before recording to show the real prompt (first 7 wrapped lines),
  or keep the paraphrase if it still matches what the narration reads out.


## Recorded 2026-12-10

- AGENT real (16 turns, 74 s): it also read `git show HEAD:` of the committed draft greeting.spec.ts (narrated). Test adds `menu-screen` visible; 22-06b re-timed. Pass on both phones: 2 passed.
