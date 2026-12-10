# 6.7 Grouping tests with describe

- **Section:** 6 Your first test
- **Type:** demo
- **Length:** 5 min
- **Goal:** Put related tests in a `test.describe` group and share their first step with `test.beforeEach`.
- **Analogy:** A `describe` block is a folder in a filing cabinet, and `beforeEach` is the cover sheet clipped to the front that applies to every page inside.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Your file has grown. There is a sign-in test, a wrong-password test, and soon a locked-account test. Every one of them starts with the same line: fill in the email. Then one day the email field gets a new test ID, and you change it in one test, then another, and miss the third. Let's stop repeating ourselves.

**SAY:** Think of a filing cabinet. You don't throw loose pages in a drawer. You put related pages in one folder with a name on the tab. And if something applies to every page in the folder, you clip a cover sheet to the front, once. In a test file, the folder is `describe`, and the cover sheet is `beforeEach`.

## Chunk 1: open a group
```ts
test.describe('Sign in', () => {
```
**SAY:** `test.describe` opens a group. We give it a name, "Sign in", and a function. Every test we write inside that function belongs to the group.

**WHY:** The group name is added in front of each test name in the terminal and in the report. So our test shows up as "Sign in, shows an error for a wrong password". Someone reading the report knows which feature it belongs to without opening the file. And `-g "Sign in"` now runs the whole group at once.

**METHOD:** `test.describe` takes a name and a function. Notice the function here is not `async`, and asks for no fixtures. A describe block only collects tests. It does not touch the phone itself.

## Chunk 2: the shared first step
```ts
  test.beforeEach(async ({ screen }) => {
    await screen.getByTestId('login-email').fill('demo@brewstop.app');
  });
```
**SAY:** `test.beforeEach` runs its function before every test in this group. Here, it fills in the email. It asks for `screen`, just like a test does.

**WHY:** The email step is now written once. If the test ID changes, we fix one line and every test in the group is fixed. Note that `beforeEach` runs once per test, not once for the whole group. Each test gets a freshly launched app, so each test needs the email filled again. If we filled it only once, the second test would start on an empty form.

**METHOD:** `test.beforeEach` takes the same kind of function as a test, and can ask for the same fixtures. Use it for steps every test in the group needs, and keep it short. If a reader has to scroll up to understand what a test does, too much has moved into `beforeEach`.

## Chunk 3: the tests inside the group
```ts
  test('signs in with the right password', async ({ screen }) => {
    await screen.getByTestId('login-password').fill('coffee123', { mask: true });
    await screen.getByTestId('login-submit').tap();
```
**SAY:** The first test starts at the password. The email is already there, because `beforeEach` ran first. It fills the right password, taps Sign in, and checks the greeting. The second test does the same with a wrong password and checks the error.

**WHY:** Each test now shows only what makes it different: which password, and what we expect to see. That makes the difference between the two tests easy to spot. Each test still has its own `expect`, because sharing steps is fine, but every test must make its own check.

## Run
**SAY:** Run the file on both phones. Watch each phone: the email is typed, then the password. That happens twice, once per test, because `beforeEach` runs before each one. In the terminal, every test name now starts with "Sign in". Four green results: two tests, two phones. Now run it with `-g "Sign in"`, and the whole group runs by its name.

## Remember
- `test.describe` groups related tests under one name, which appears in the report.
- `test.beforeEach` runs before every test in the group. Put shared first steps there.
- Each test still starts with a freshly launched app, and still makes its own check.

## Exercise
Add a third test to the "Sign in" group: "shows an error for a locked account". It uses a different email, `locked@brewstop.app`, so think first: can it stay in this group as it is? Try moving it into a second `test.describe` group called "Locked account", with its own `beforeEach`, and expect `login-error` to have the text "This account is locked".
