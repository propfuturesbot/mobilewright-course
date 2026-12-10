# 9.9 Soft assertions

- **Section:** 9 Assertions and auto-waiting
- **Type:** demo
- **Length:** 4 min
- **Goal:** Use `expect.soft` to check several things on one screen and see every failure in one run.
- **Analogy:** A house inspector walks through every room and hands you the full list of problems at the end, instead of leaving at the first cracked tile.
- **Mobilewright:** 1.0.1
- **Device-verified:** no
- **Break:** `toHaveText('Signed in as demo@brewstop.app')` → `toHaveText('Signed in as someone@brewstop.app')`

## Hook
**SAY:** A new release breaks three things on the Settings screen. Your test checks all three, one after the other. You run it. It fails on the first one. You fix it and run again, which takes two minutes on two phones. It fails on the second one. Fix, run, fail on the third. Three rounds to learn what one run could have told you.

**SAY:** When you buy a house, an inspector walks through it. If the inspector found a cracked tile in the hall and went home, you would have to call them back for every room. A good inspector writes each problem on a clipboard and keeps walking. At the end you get the whole list. `expect.soft` is the clipboard.

## Chunk 1: a hard check that the screen is right
```ts
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-title'))
    .toHaveText('Settings');
```
**SAY:** We are signed in. We tap the Settings tab, then check the title says "Settings". This is a normal assertion, not a soft one.

**WHY:** If this fails, we are not on the Settings screen at all, and every check after it would fail for the same reason. Ten failures that all mean "wrong screen" only hide the real problem. So the check that the rest depends on stays hard: it stops the test at once. That is the rule. Hard for the things that later steps need, soft for the things that are independent of each other.

## Chunk 2: the first item on the clipboard
```ts
  await expect.soft(screen.getByTestId('settings-email'))
    .toHaveText('Signed in as demo@brewstop.app');
```
**SAY:** We write `expect.soft` instead of `expect`. The rest is the same: the email line should say "Signed in as demo@brewstop.app".

**WHY:** If this check fails, the test is marked as failed and the failure is written down, but the test does not stop. It carries on to the next line. That is the whole idea. Everything else about the assertion is unchanged. It still waits for up to five seconds, and it still needs an `await`.

**METHOD:** `expect.soft` works with every assertion: on the screen, on plain values, and with `not`. At the end of the test, the report lists every soft failure, and the test is red if there was even one.

## Chunk 3: name each check
```ts
  await expect.soft(
    screen.getByTestId('settings-save'),
    'Save is off until the name changes',
  ).toBeDisabled();
  await expect.soft(
    screen.getByTestId('settings-order-updates'),
    'Order updates start on',
  ).toBeChecked();
  await expect.soft(
    screen.getByTestId('settings-marketing'),
    'Marketing emails start off',
  ).not.toBeChecked();
```
**SAY:** Three more soft checks. The Save button is disabled, because nothing has been changed yet. Order updates are on. Marketing emails are off. Each one has a short message after the locator.

**WHY:** When several checks can fail together, the report becomes a list. A list of "expected element to be checked" three times is hard to read. With a message, each line in the list says what the rule was, in plain words, so whoever reads it knows which setting broke without opening the code.

**METHOD:** The second argument to `expect` or `expect.soft` is a message. It becomes the step title in the report and is added to the front of the error when the check fails.

## Run
**SAY:** Run it on both phones. Settings opens, and all four soft checks pass. Green on both.

**SAY:** Now break it. I change the email I expect to "someone". Run again. Red, but look at the steps in the report. The email check failed, and the three checks after it still ran and passed. If two settings had broken, you would see both failures in this one run.

**SAY:** One cost to know about. A failing soft check still waits its full five seconds before it gives up. That is fine for four checks. For forty, use soft checks on one screen at a time, and keep them for things you really want to see together.

## Remember
- `expect.soft` writes the failure down and keeps going. The test is still red at the end.
- Keep a check hard when later steps depend on it, like being on the right screen.
- Give soft checks a message, so the list of failures reads like a list of rules.

## Exercise
Open the Latte, `menu-item-5`. With a hard check, make sure `item-name` says "Latte". Then use soft checks for three things: the price says "$4.00", the Small size is checked, and the description contains "latte". Break two of them on purpose and confirm both show up in one run.
