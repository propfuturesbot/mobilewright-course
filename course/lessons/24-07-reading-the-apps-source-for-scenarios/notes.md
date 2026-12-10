# 24.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~75 s) + IDE specs `24-07-code` (prompt, a text-only agent session, then the
  source the agent read) and `24-07b-code` (the agent's `ordering-from-source.md`, remember, outro). No phones.
- `CartScreen.tsx.txt` is lines 16-56 of `demo-app/src/screens/CartScreen.tsx` (the component's start up to the
  order screen), re-wrapped Prettier-style to 68 characters. Code unchanged. `demo-app/` itself is not touched.
- AGENT `agent`: real repo, read-only except its output file in this folder. `platforms: []`.
- `ordering-from-source.md` is the writer's **placeholder**; every rule in it is true (checked by reading the
  source on 2026-12-09): `setOrderNumber(1042)` for every order; the order screen's `order-title` "Order placed"
  has no getter in `src/screens/cart.screen.ts` and no test; cart links add Small (`addToCart(item, 'Small')`),
  skip unknown ids (`if (item)`), and sign the demo user in (`setUser((u) => u ?? demo)`). After recording:
  `python3 ../23-02-claude-md-the-projects-handbook/softwrap.py ordering-from-source.md ordering-from-source.md.txt`.
- **Hand-off to section 25:** the narration says I added ORD-014 and ORD-015 to the catalog. The reviewed text of
  both lives in `../25-03-when-the-framework-is-missing-a-piece/ORD-014.md` and
  `../25-06-when-the-test-fails-because-the-app-is-wrong/ORD-015.md`; the lane appends them to the section-25
  scratch copy's `docs/scenarios/ordering.md` (see 25.2's notes). The real `docs/scenarios/` is not changed.
- **Clean agent sessions.** Run every `claude -p` session for this lecture with the same model and flags, and
  with no user-level instructions, hooks or memory servers loaded (the owner's `~/.claude/CLAUDE.md` and its
  startup hook would otherwise leak into the session). For example a clean `CLAUDE_CONFIG_DIR` that holds only
  the login, or `--setting-sources project`. TODO(verify) which of the two the lane uses, and note it here.

## TODO(verify)

- Rewrite `24-07b-code` from the real file (ids may differ; keep "ORD-014" / "ORD-015" in section 25 for the
  scenarios we chose, whatever numbers the agent gave them, and say so if they differ).
- If the agent does not flag the 1042 order number, say that plainly in step `o15` and point at the line yourself
  (step `order` already shows it).

## Recorded 2026-12-10

- Clean session. AGENT 13 turns, 112 s: 14 scenarios ORD-014..ORD-027 (its ORD-014 = own order number, its ORD-015 =
  "Order placed" ghost after a cart link), 3 probable bugs, the any-link-signs-in risk. Its numbering differs from
  the section-25 hand-off; the 24-07b `review` narration says so honestly: I took the confirmation-screen rule (which
  it did not list) as ORD-014 and its own-number rule as ORD-015, matching 25-03/ORD-014.md and 25-06/ORD-015.md.
