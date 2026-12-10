# 25.4 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE segment `25-04-code`: the agent runs its two tests (from 25.2 and
  25.3), then my own run on both phones.
- Section-25 scratch copy `../mw-scratch/25`, AFTER 25.3. Both phones online. No Mobile MCP in `allowedTools`.
- AGENT `agent` records Android only; the iPhone runs appear in the terminal lines. The session is long (12 test
  runs); speed the video up in the edit and say so ("I've sped it up").
- `order.spec.ts.txt`: placeholder = the two tests as written in 25.2 and 25.3. Replace with the final version from
  `git -C ../mw-scratch/25 diff tests/cart/order.spec.ts` after this session.
- Run `pass`: `npx mobilewright test tests/cart/order.spec.ts -g "empties it after confirmation|shows the confirmation screen"` in the scratch copy, both phones (the lane
  adds `--workers=2`). The grep assumes the test names are the scenario titles in lower case.

## TODO(verify)

- `agent`, `after`, `report`: rewrite from the real session (which runs failed, why, what changed; the real counts).
  If nothing failed, say so; do not invent a fix.
- Two `mobilewright test` processes at once break each other (docs/VERIFIED.md). If the agent starts the iOS and
  Android runs in parallel, the session will show WebSocket 1006 errors: that is real and worth one honest sentence,
  but then re-record with a prompt line "run one phone at a time".
- Fix the `-g` pattern to the real test names.


## Recorded 2026-12-10

- AGENT 20 turns, 203 s, $0.43: nothing failed. 6/6 per test per phone, then it noticed 2 workers shared one phone and re-ran with --workers=1: 6/6 again (24 passes per phone pair). Catalog: both Automated in row + entry. My pass run: 4 passed. Narration says nothing failed; outro says 24 green runs. The CourseSmith opener still pictures a failure and a fix (not changed).
