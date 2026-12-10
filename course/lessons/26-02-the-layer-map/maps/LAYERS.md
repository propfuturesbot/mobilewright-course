# Layer map

Built from CLAUDE.md, docs/ARCHITECTURE.md and every import
line in src/ and tests/. An arrow means "imports from".
Every arrow below is an import that exists today.

```mermaid
flowchart TD
  T[tests] --> FX[6 fixtures]
  FX --> FL[5 flows]
  FX --> S[4 screens]
  FX --> D[3 data]
  FX --> U[2 utils]
  FL --> S
  FL --> D
  FL --> U
  S --> D
  S --> U
  D --> C[1 config]
  CFG[mobilewright.config.ts] --> C
```

The rule: import only downwards. (CLAUDE.md, "The layers")
Nothing in src/ imports from tests/. (docs/ARCHITECTURE.md)

## The layers, bottom up

| # | Folder | Holds | Example | Rule |
|---|---|---|---|---|
| 1 | src/config | env, phones | env.ts | only it reads env |
| 2 | src/utils | links, dialogs | deeplinks.ts | no app screens |
| 3 | src/data | users, menu | users.ts | no logic |
| 4 | src/screens | locators | base.screen.ts | no asserts |
| 5 | src/flows | cross-screen | order.flow.ts | no asserts |
| 6 | src/fixtures | the `test` | index.ts | no test logic |
| 7 | tests/ | behaviour | cart/order.spec.ts | fixtures only |

Rules: CLAUDE.md, "The layers" table and "Rules".

1. Config reads process.env; nothing else does.
   (src/config/env.ts:15, src/config/targets.ts:49)
2. Utils hold deep links, dialogs, navigator and platform.
   They import only @mobilewright/core and each other.
   (src/utils/navigator.ts:2-3, src/utils/dialogs.ts:2)
3. Data imports only config: users.ts takes env.
   (src/data/users.ts:2; menu.ts and places.ts import nothing)
4. Screens import BaseScreen, data types and utils.
   (src/screens/cart.screen.ts:1-3, base.screen.ts:11-13)
5. Flows import data, screens and utils.
   (src/flows/auth.flow.ts:9-14, order.flow.ts:1-8)
6. Fixtures import data, flows, screens and utils, and
   re-export what tests need. (src/fixtures/index.ts:9-27,
   src/fixtures/index.ts:68-73)
7. All 8 spec files import only '../../src/fixtures'.
   (line 1 of each file in tests/)

## Reality check

Wrong-way imports: none found.

- No file in src/ imports from tests/. (grep of src/)
- No screen imports a flow or fixture. (src/screens/*.ts)
- No util imports data, screens, flows or fixtures.
  (src/utils/*.ts)
- Data imports only config. (src/data/users.ts:2)

Things to know, not violations:

- Flows import test from @mobilewright/test, for
  test.step. (src/flows/auth.flow.ts:9, order.flow.ts:1)
- BaseScreen imports expect, for expectLoaded().
  (src/screens/base.screen.ts:11)
- favoriteRow finds by label, not test ID. A comment says
  why, but there is no "framework-allow" marker.
  (src/screens/menu.screen.ts:16-20)
- Two iOS system buttons are found by role: "Not Now"
  (src/screens/login.screen.ts:36) and "Open"
  (src/utils/navigator.ts:23).
- The docs disagree with the code in two places:
  - The Utils table lists three files; navigator.ts is
    missing. (docs/ARCHITECTURE.md, "Layer 2: Utils")
  - The diagram has no fixtures -> utils arrow, but
    index.ts imports deeplinks, dialogs, navigator and
    platform. (docs/ARCHITECTURE.md, "The six layers";
    src/fixtures/index.ts:24-27)
