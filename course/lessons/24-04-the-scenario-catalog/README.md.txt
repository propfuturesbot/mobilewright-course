# Scenario catalog

A scenario is one thing a user does and what should happen, written
before any code. The catalog is the list of everything worth
testing, whether or not it is automated yet.

Why keep it:

- It separates **deciding what to test** from **writing the test**.
  People decide; agents can help draft and automate.
- It shows gaps: scenarios with no test.
- It gives a coding agent a precise brief. `/write-test` takes a
  scenario ID.

## One file per feature

| File | Feature |
| --- | --- |
| [sign-in.md](sign-in.md) | Sign in and first launch |
| [ordering.md](ordering.md) | Cart and placing an order |

Add a file when you add a feature. `/explore-app` drafts one for
you.

## Format

Each scenario is a heading and a table.

```markdown
### ORD-002 Changing the quantity changes the total

| Field | Value |
| --- | --- |
| Feature | Ordering |
| Priority | P2 |
| Type | Functional |
| Preconditions
  | Signed in. Espresso and Butter Croissant in the cart. |
| Steps | 1. Tap + on the Espresso line. |
| Expected
  | Quantity shows 2. The Espresso line shows $6.00. The total shows
    $8.00. |
| Automated by
  | `tests/cart/order.spec.ts` › changing the quantity changes the
    total |
| Status | Automated |
```

## Fields

| Field | What to write |
| --- | --- |
| ID
  | Feature prefix and a number: `SIGN-001`, `ORD-004`. Never reuse
    a number. |
| Title | A sentence about behaviour. It becomes the test's name. |
| Feature | The feature folder under `tests/`. |
| Priority
  | `P1` the app is unusable without it (becomes `@smoke`). `P2`
    important (`@regression`). `P3` nice to have. |
| Type
  | `Functional`, `Negative` (errors and refusals), `Edge` (limits
    and unusual input), `Platform` (differs between iOS and
    Android). |
| Preconditions
  | The state before step 1. Prefer states a deep link can reach. |
| Steps | Numbered user actions. No test IDs, no code. |
| Expected | What the user sees. Exact text where it matters. |
| Automated by | Spec file and test name, or `—`. |
| Status
  | `Automated`, `Not automated`, `Blocked` (say by what), or `Won't
    automate` (say why). |

## Rules

- One behaviour per scenario. If "Expected" lists unrelated things,
  split it.
- Write what the user sees, not how the app is built.
- Do not delete a scenario when its test is deleted. Change its
  status.
- When a test is added or renamed, update "Automated by" in the same
  pull request.
- Not everything should be automated. `Won't automate` with a reason
  is a valid, useful status.
