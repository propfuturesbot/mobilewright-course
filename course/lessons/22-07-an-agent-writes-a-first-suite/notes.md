# 22.7 notes for the recording lane

- **Environment:** export `BREWSTOP_EMAIL=demo@brewstop.app` and `BREWSTOP_PASSWORD=coffee123` in the shell that runs
  the lane (the agent's runs and the `pass` recording read them).
- **Before the AGENT run, delete `first-suite.spec.ts` from this folder** so the folder has no test in it (the
  narration says "with no test in it"). The committed file is a draft of the expected result, so the spec builds
  and the checker passes; the session writes the real one.
- **AGENT run:** Android only; long session (exploring three scenarios plus at least three test runs). The agent may
  run `npx mobilewright test ... --project=android` itself. Then the `pass` recording runs the suite on both phones.
- **"From an empty folder":** COURSE.md's wording. In this repo the skill finds the root `mobilewright.config.ts`, so
  it adapts (skill section 4) rather than doing greenfield setup (section 3). The narration says so honestly.
  A true greenfield demo (`npm i -D mobilewright @mobilewright/test`, `npx mobilewright init`) would need a separate
  scratch project outside this repo: not recorded.
- Draft facts: `login-error` text "Wrong email or password" (`demo-app/src/screens/LoginScreen.tsx`);
  searching "latte" leaves 6 items (Latte, Iced Latte, Vanilla Latte, Caramel Latte, Matcha Latte, Turmeric Latte;
  the filter is a case-insensitive substring match in `MenuScreen.tsx`); the count reads "6 items".
  `test.beforeEach` is taught in 12.1.
- **Stills:** `public/22-07/{ios,android}-login.png` from the `pass` recording.

## TODO(verify)

- Replace `first-suite.spec.ts` with the agent's real file and re-time every `type`/`explain`/`method` step
  (`showLines`, `typeFrom`, `focus`, marks as exact substrings) and its narration. The draft's structure
  (`describe` + `beforeEach` filling the email) is a guess; describe what the agent really did.
- The `agent` narration (adapt, explore three scenarios, write, run three times) and the turns / time / cost line:
  quote the real numbers in the `agent` step if they're notable.
- If any run failed during the session, keep it in the narration: what failed, and whether the agent fixed the test
  or reported a bug. Never cut it to look clean.
- Whether the three tests pass on iOS in one run (the wrong-password test must not leave a "Save Password?" sheet;
  the simulator must have AutoFill off via `npm run setup:ios-simulator`).
- `terminal["agent-prompt"]` in the spec is a shortened paraphrase of the prompt. `record.py` only writes that key
  when it is missing (`setdefault`), so delete it before recording to show the real prompt (first 7 wrapped lines),
  or keep the paraphrase if it still matches what the narration reads out.


## Recorded 2026-12-10

- AGENT run real: 22 turns, 194 s, $0.75; first run passed, it fixed one >68 line and ran 3 more times. File differs from the draft (adds menu-screen visible, 40-items precheck, menu-item-5/1 checks); steps re-timed. Pass on both phones: 6 passed.
