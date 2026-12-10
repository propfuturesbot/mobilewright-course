# 17.5 notes for the recording lane

- Type: demo (framework walk). Opener (`opener.md`, ~65 s) + IDE segment (`video/lectures/17-05-code/spec.json`).
  No phones.
- Code shown: `data.ts.txt` here = all three files of `src/data/` (users.ts, menu.ts, places.ts), each the whole
  real file re-wrapped to <= 68 characters and introduced by a `// ── src/data/<file> ──` line. Each part was
  checked token-for-token against the real file. 83 lines. Tab name "src/data (3 files)".
- Facts: latte id 5 / $4.00, Large +$1.00, so `priceOf(menu.latte, 'Large')` = "$5.00" (as in tests/cart/order.spec.ts
  and lecture 16.2). "line thirty-one" in the `priceof` step is the latte's line in `data.ts.txt` (line 9 of the real
  `src/data/menu.ts`). counts: all 40, coffee 16, tea 12, bakery 12.
- Rule named: T6 (no account literals in tests). Prices: docs/BEST-PRACTICES.md review checklist ("no literal
  emails, passwords or prices"); there is no checker rule for prices, and the narration says so.
- "section 18 turns each of these into its own test with a loop": `tests/stores/nearest-store.spec.ts`, lecture 18.5.
- Runs (terminal only): `where` = `grep -rl "@brewstop.app" src tests` (real output at writing time:
  `src/config/env.ts`, `src/data/users.ts`); `lint` = `npm run lint:framework` (real output at writing time).
