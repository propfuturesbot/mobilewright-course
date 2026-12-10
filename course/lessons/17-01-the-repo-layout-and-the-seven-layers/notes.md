# 17.1 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, ~5 min). First lecture of Section 17 ("Welcome to section 17").
- Repo layout (scene 2): `apps/`, `demo-app/`, `src/`, `tests/`, `tools/`, `docs/`, `mobilewright.config.ts`
  all exist at the repo root. Test folders (scene 3): auth, menu, cart, stores, settings, help, navigation (as in
  `tests/` and docs/ARCHITECTURE.md).
- Layer table (scene 5): COURSE.md Section 17 table / CLAUDE.md "The layers".
- Import chain (scene 6) is real: `tests/cart/order.spec.ts` imports `../../src/fixtures`; `src/fixtures/index.ts`
  imports `../flows/order.flow`; `order.flow.ts` imports `type { MenuScreen } from '../screens/menu.screen'`;
  `menu.screen.ts` imports `priceOf, type Drink` from `../data/menu`; `src/data/users.ts` imports `env` from
  `../config/env`.
- Scene 7: `npm run lint:framework` output at writing time: "✓ 29 files follow the framework rules"
  (run 2026-12-09). Rule prefixes T/S/F/C are the ids in `tools/check-framework.mjs`. The narration says
  "Some of those must-nots are checked": the import direction between src layers is NOT checked by the script.
- Ends on the next-lecture scene; no "Thanks for watching".

## TODO(verify)

- The file count "29" changes if files are added to src/ or tests/; re-run `npm run lint:framework` before export.
