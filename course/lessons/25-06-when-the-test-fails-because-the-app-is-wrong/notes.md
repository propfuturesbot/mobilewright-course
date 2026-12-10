# 25.6 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~85 s) + IDE specs `25-06-code` (session, the test, the red run, the
  "bend" edit and its undo) and `25-06b-code` (the agent's `report.md`, remember, outro).
- Section-25 scratch copy `../mw-scratch/25`, AFTER 25.5. Both phones online. No Mobile MCP in `allowedTools`.
- `ORD-015.md` (this folder) is the scenario as reviewed in 24.7 (row, `---`, entry); 25.2's setup appends it to
  the scratch copy's catalog.
- The app really is wrong here: `demo-app/src/screens/CartScreen.tsx` calls `setOrderNumber(1042)` for every order,
  so the second order shows the same "Order #1042 is being prepared". The test MUST fail (`fail` expects fail).
- `order.spec.ts.txt` and `report.md` are the writer's **placeholders**. Replace them with the agent's real test
  (from the scratch copy diff, re-wrapped Prettier-style if needed) and its real `report.md` (copied out by `collect`).
- Run `fail`: `npx mobilewright test tests/cart/order.spec.ts -g "its own number"` in the scratch copy, both phones, expected to
  FAIL. The `bend` / `unbend` steps are IDE edits only (nothing is run with the bent line).
- Still `25-06/<ios|android>-end.png`: the order screen with "Order #1042 is being prepared" (last frame of `fail`).
- `getText` is used in lesson 8.8 (`course/lessons/08-08-reading-values/test.spec.ts`); "plain values do not wait"
  is lecture 9.7.

## TODO(verify)

- Everything about the agent's behaviour is a prediction: that it ran the test on both phones, read the source,
  did NOT weaken the assertion, set Status to Blocked and wrote the report. If it DID weaken the assertion or mark
  the test as skipped, that is a finding: show it honestly, and use it to tighten CLAUDE.md the 23.8 way (in the
  narration), instead of pretending it behaved.
- If the agent waited for the number differently (or not at all), rewrite `first_type` / `gettext`. If it read the
  text without waiting and the test is flaky, say so.
- Replace the predicted failure text with the real one (`terminal.fail`).


## Recorded 2026-12-10

- AGENT 21 turns, 168 s, $0.56: test fails 3/3 per phone ('Expected element NOT to have text "Order #1042 is being prepared"'), assertion NOT bent, report written, new `CartScreen.done()` (tap Done + expectLoaded). Catalog Status: 'Automated (fails: probable app bug)', not Blocked; remember point changed accordingly. order.spec.ts.txt replaced; bend/unbend edits re-pointed (lines 28-29).
