# 25.5 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE specs `25-05-code` (the `/review-test` session and its `review.md`)
  and `25-05b-code` (my own reading of `tests/cart/order.spec.ts`).
- Section-25 scratch copy `../mw-scratch/25`, AFTER 25.4. Text only, no phone.
- AGENT `agent` writes `course/lessons/25-05-reviewing-agent-written-tests/review.md` INSIDE the scratch copy; `collect` copies it to the same path
  in the real repo. `review.md` here now is the writer's **placeholder** (every line is 68 characters or fewer; if
  the real one has longer lines, re-wrap it with `../23-02-claude-md-the-projects-handbook/softwrap.py` into
  `review.md.txt` and point `code_from` at that).
- `order.spec.ts.txt`: the real "a customer orders a drink from the menu" test from `tests/cart/order.spec.ts`,
  re-wrapped Prettier-style (code unchanged), a comment standing for the four other existing tests, then the two
  new tests as they stand after 25.4 (placeholders until then).
- Facts: the existing test's last line is `toContainText('Order #')` (real); the app's order number is always 1042
  (`demo-app/src/screens/CartScreen.tsx`), so neither `toContainText('Order #')` check can catch it.

## TODO(verify)

- Rewrite `25-05-code` from the real `review.md` (it may find other things, or nothing; never put words in its
  mouth). `25-05b-code` is my own reading and stays, but its `q1` / `q3` marks must match the real tests.
- Step `outcome` says I change ORD-007's Expected myself. If the lane records the IDE only, that is narration; do
  not change the real `docs/scenarios/ordering.md` for it.


## Recorded 2026-12-10

- AGENT 10 turns, 58 s: two must-fix items, both real: (1) the 3-runs claim has no evidence on disk (my pass recording overwrote test-results), (2) the catalog is half staged (MM) - caused by the lane's own `git add`; narration owns both. review.md.txt via softwrap (code_from). 25-05b's order.spec.ts.txt rebuilt from the real tests; q2b now shows the regex also passes for a constant number.
