# Coverage map

From `npx mobilewright test ./tests --list`: "Total: 62 tests
in 8 files". That is 31 tests, each listed once for ios and
once for android. Tags come from the same list (`--reporter
=json`).

| Feature      | File, under tests/        | Tests | smoke |
| ------------ | ------------------------- | ----- | ----- |
| First launch | auth/first-launch.spec.ts | 1     | 0     |
| Sign in      | auth/login.spec.ts        | 4     | 1     |
| Ordering     | cart/order.spec.ts        | 6     | 1     |
| Help page    | help/help-webview.spec.ts | 2     | 0     |
| Menu         | menu/menu.spec.ts         | 6     | 1     |
| Deep links   | navigation/deep-links...  | 3     | 1     |
| Settings     | settings/settings.spec.ts | 5     | 1     |
| Stores       | stores/nearest-store...   | 4     | 1     |
| Total        |                           | 31    | 6     |

Every other test is @regression: 25 in all.

## Skipped or fixme on a platform

The list shows every test as expected to pass. These
conditions sit in the spec files and apply at run time:

- Android, test.fixme: the 2 help tests. A second web-view
  session in one run hangs mobilecli.
  (tests/help/help-webview.spec.ts:8, docs/VERIFIED.md)
- Android, test.fixme: the 4 store tests. setGeolocation
  does not reach the app on the local emulator.
  (tests/stores/nearest-store.spec.ts:7, docs/VERIFIED.md)
- Real iPhone, test.skip: the first-launch test. App data
  cannot be cleared there. Simulators run it.
  (tests/auth/first-launch.spec.ts:7)

## Gaps

Scenarios not automated (docs/scenarios/*.md):

- P1: none.
- P2: ORD-007, ORD-010, ORD-013, SIGN-006, SIGN-007.
- P3: ORD-008, ORD-011, ORD-012, SIGN-008, SIGN-009.
- SIGN-010 is "Won't automate", with a reason.

Features with no scenario file:

- Only sign-in.md and ordering.md exist. Menu, deep links,
  settings, stores and the help page have tests but no
  scenarios. (Deep links share ORD-006 in ordering.md.)

Features with no @smoke test:

- First launch and the help page.

Also seen:

- ORD-009: the table says Automated, but its own
  "Automated by" row still says "—". (ordering.md:139)
