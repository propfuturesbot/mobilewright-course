# 25.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE specs `25-03-code` (the session, then `src/screens/cart.screen.ts`)
  and `25-03b-code` (the new test in `tests/cart/order.spec.ts`, check, remember, outro).
- Runs in the section-25 scratch copy `../mw-scratch/25` (set up in 25.2's notes), AFTER 25.2.
- `ORD-014.md` (this folder) is the scenario as reviewed in lecture 24.7, in two parts separated by a `---` line:
  the summary-table row and the entry. The setup script in 25.2's notes appends both to the scratch copy's catalog.
- `cart.screen.ts.txt` and `order.spec.ts.txt` are the writer's **placeholders**. `cart.screen.ts.txt` is the real
  class's first lines (each getter on its own line, as in the real file) plus the predicted new getter, and one
  comment line standing for the rest of the class. Replace with the agent's real diff after recording.
- Facts: `order-title` ("Order placed") exists in `demo-app/src/screens/CartScreen.tsx` and has no getter in
  `src/screens/cart.screen.ts` on 2026-12-09; rule T2's regex in `tools/check-framework.mjs`.
- AGENT `agent`: Android recorded; must stop after `npm run check` (no phone runs).
- Run `check`: `npm run check` in the scratch copy, terminal only.

## TODO(verify)

- What the agent really did with the missing heading. If it used `/add-screen` and made an `OrderScreen`, that is
  also a right answer (the lecture's description allows it): rewrite `agent`, `getter`, `why`, and show the new
  screen file instead. If it put a locator in the test, `check` fails on T2: keep it and narrate it honestly, then
  record a follow-up prompt "Fix what npm run check reports." before 25.4.


## Recorded 2026-12-10

- AGENT 15 turns, 35 s: added `get orderTitle()` to CartScreen (exactly the predicted line) and the test, with `.toHaveText(/^Order #\d+ is being prepared$/)` instead of toContainText; it updated the summary row too. 25-03b re-timed (27 lines).
