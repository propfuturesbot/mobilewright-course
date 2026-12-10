# Coverage map

From `npx mobilewright test tests --list`: 31 tests, each
listed once for ios and once for android.

| Feature      | File, under tests/        | Tests | smoke |
| ------------ | ------------------------- | ----- | ----- |
| Sign in      | auth/login.spec.ts        | 4     | 1     |
| First launch | auth/first-launch.spec.ts | 1     | 0     |
| Ordering     | cart/order.spec.ts        | 6     | 1     |
| Help page    | help/help-webview.spec.ts | 2     | 0     |
| Menu         | menu/menu.spec.ts         | 6     | 1     |
| Deep links   | navigation/deep-links...  | 3     | 1     |
| Settings     | settings/settings.spec.ts | 5     | 1     |
| Stores       | stores/nearest-store...   | 4     | 1     |
| Total        |                           | 31    | 6     |

Every other test is @regression: 25 in all.

## Platforms

- All 31 run on both phones, except: on Android the 4
  store tests and the 2 help tests are test.fixme.
  (tests/stores/nearest-store.spec.ts:7,
  tests/help/help-webview.spec.ts:8, docs/VERIFIED.md)

## Gaps

- P2 scenarios not automated: ORD-007, ORD-010, ORD-013,
  SIGN-006, SIGN-007. (docs/scenarios/*.md)
- P3 not automated: ORD-008, ORD-011, ORD-012, SIGN-008,
  SIGN-009. SIGN-010 is "Won't automate", with a reason.
- Only two features have a scenario file: sign-in.md and
  ordering.md. Menu, stores, settings, help and deep
  links have tests, but no scenarios.
- No @smoke test: first launch and the help page.
- ORD-009: the table says Automated, but its own
  "Automated by" row still says "—".
