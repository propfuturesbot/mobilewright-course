# 26.3 notes for the recording lane

- Type: demo. Opener (about 70 s) + IDE segment `26-03-code`, file `maps/ONE-TEST.md`, no phones.
- The `agent` recording is a real Claude Code session (`"cmd": "AGENT"`, `platforms: []`: terminal only, no phone).
  The prompt is in `recordings.agent.prompt`; the `prompt` step shows it as terminal text.
- `maps/ONE-TEST.md` in this folder is the writer's expected version, checked line by line against the repo on 2026-12-09.
  The agent's run overwrites it. That is intended: the IDE then shows what the agent really wrote.
- Facts: `tests/cart/order.spec.ts:22` "changing the quantity changes the total"; fixtures `src/fixtures/index.ts:55`
  (cartScreen) and `:64` (order); `OrderFlow.startWithCart` `src/flows/order.flow.ts:35`; `links.cart`
  `src/utils/deeplinks.ts:12`; `Navigator.open` `src/utils/navigator.ts:20`; loaded marker `cart.screen.ts:6`,
  `base.screen.ts:30`; `line()` `cart.screen.ts:15`; `id()` `base.screen.ts:25`; app button
  `demo-app/src/screens/CartScreen.tsx:78`; `money` `src/data/menu.ts:19`. $3.00 * 2 + $2.00 = $8.00 (order.spec.ts:30).
- "Only two arrows reach the phone" is true of the diagram as drawn (openUrl and the tap); `expectLoaded` and the
  final `expect` also read the phone's screen. If a viewer could object, soften to "only two arrows act on the phone".

## TODO(verify)

- After recording, compare the agent's real `maps/ONE-TEST.md` with the narration of every `type` / `explain` step. Every
  `marks[].text` must still be an exact substring of its line, and `focus` / `showLines` must still fit the file.
  If the agent's file differs, adjust the steps (or the narration) to what it wrote. Never promise output it did not give.
- Replace `terminal.agent` with the session's real tool calls (the lane does this from the stream).


## Recorded 2026-12-10

- AGENT real (16 turns, 79 s). ONE-TEST.md is 171 lines (11 steps, into demo-app source); steps re-authored as section reveals.
