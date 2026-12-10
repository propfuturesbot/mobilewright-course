# 33.3 notes for the recording lane

- Type: demo. Opener (~75 s) + IDE segment `33-03-code`, file `settings-save.spec.ts` (a real spec importing
  `../../../src/fixtures`, like 27.3's `clear-cart.spec.ts`; type-checks with `npx tsc --noEmit -p .` on 2026-12-09).
- Record AFTER 33.2 (its prompt reads 33.2's `settings.md`).
- AGENT `agent`: `/write-test` for SET-003, Android recorded. Tools: Read/Write/Edit/Grep/Glob/Skill, `npm run
  check`, `npx mobilewright test` (no Mobile MCP: the screen object already has every element, and leaving MCP out
  avoids the leftover mobilecli daemon, docs/VERIFIED.md issue 11). **Delete my draft `settings-save.spec.ts` first.**
- Run `pass`: `npx mobilewright test {spec} --repeat-each=3` on both phones (record.py adds `--workers=2`), expect 6
  passed. Start: any screen (the test deep-links to Settings, signed in, like tests/settings).
- Facts: `links.settings`, `settingsScreen.expectLoaded()`, `saveName`, `displayName` (src); `toBeDisabled` /
  `toBeEnabled` on a Button are used in tests/auth/login.spec.ts (verified on both phones).

## TODO(verify)

- The draft has never run on a device. Check: `fill('   ')` replaces the field's text (the `review` narration says
  it does) and the app then disables Save; `toBeDisabled` right after opening Settings (name unchanged).
- After recording, replace the draft with the agent's real file and re-time all `type` steps, marks and narration
  (`t_import` ... `review`). If the agent used other names, assertions or no describe, describe what it really did.
- On iOS the keyboard may stay open after `fill`; the test only asserts, so it should not matter. Check the run.


## Recorded 2026-12-10

- AGENT real (17 turns, 197 s): passed 3/3 on Android, then tried iOS on its own: failed with toHaveText (an iOS text field reports its label), switched to toHaveValue, then 3/3 on both. Steps re-timed to the real 34-line file (adds users import, toHaveValue, clear/spaces/current-with-spaces/new-name states). Pass: 6 passed (48 s).
