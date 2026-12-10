# Layer map

Built from CLAUDE.md, docs/ARCHITECTURE.md and every import
line in src/ and tests/. An arrow means "imports from".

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
```

## The layers, bottom up

1. Config, src/config: env.ts reads environment variables,
   targets.ts picks the phones. (src/config/env.ts)
2. Utils, src/utils: deep links, dialogs, navigator and
   platform. Knows nothing about Brew Stop's screens.
3. Data, src/data: users, menu and places. Imports only
   config. (src/data/users.ts:2)
4. Screens, src/screens: one class per screen. Locators by
   test ID, no asserts. (src/screens/base.screen.ts)
5. Flows, src/flows: tasks across screens, AuthFlow and
   OrderFlow. (src/flows/order.flow.ts)
6. Fixtures, src/fixtures/index.ts: builds every screen and
   flow. The only import a test needs.
7. Tests, tests/<feature>: behaviour and assertions. All 8
   spec files import '../../src/fixtures'.

## Reality check

- Wrong-way imports: none found. Nothing in src/ imports
  from tests/, and no screen imports a flow.
- Flows also import test from @mobilewright/test, for
  test.step. BaseScreen imports expect, for expectLoaded().
- Screens find elements by test ID, with one commented
  exception: favoriteRow uses getByLabel. (menu.screen.ts)
- Two iOS system prompts are found by role: "Not Now" in
  login.screen.ts and "Open" in navigator.ts.
- docs/ARCHITECTURE.md lists three files in src/utils.
  There are four: navigator.ts is missing from its table.
