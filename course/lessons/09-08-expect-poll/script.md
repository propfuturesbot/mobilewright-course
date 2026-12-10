# 9.8 `expect.poll` for anything else

- **Section:** 9 Assertions and auto-waiting
- **Type:** demo
- **Length:** 5 min
- **Goal:** Make any check wait, by giving `expect.poll` a function that it calls again and again until the value is right.
- **Analogy:** A child in the back seat asking "are we there yet?" every few minutes, and stopping the moment the answer is yes.
- **Mobilewright:** 1.0.1
- **Device-verified:** no
- **Break:** `.toEqual({ label: 2, rows: 2 })` → `.toEqual({ label: 2, rows: 3 })`

## Hook
**SAY:** You want to check that searching makes the menu shorter. Not "shows six items", just "fewer than before", because the menu changes every season. There is no `toHaveFewerItems` assertion. You could read the number and compare it, but you saw in the last lecture what happens when you read too early. You need a plain value check that also waits.

**SAY:** Picture a long car trip with a child in the back seat. Every few minutes: "are we there yet?" No. A bit later: "are we there yet?" No. Then one time the answer is yes, and the asking stops. `expect.poll` is that child. You give it a question, written as a function. It asks, checks the answer, and if the answer is wrong it waits a little and asks again.

## Chunk 1: write the question as a function
```ts
  const menuCount = screen.getByTestId('menu-count');
  const itemsShown = async () =>
    parseInt(await menuCount.getText(), 10);
```
**SAY:** We are signed in. We store the count line. Then we write a small function called `itemsShown`. It reads the count line's text, for example "40 items", and turns it into the number 40.

**WHY:** It must be a function, not a value. A value is a photo, taken once. A function is the question itself, so it can be asked again and get a fresh answer each time. `parseInt` reads the number at the start of the text and stops at the space. While the menu is loading, the text is "Loading menu", there is no number at the start, and `parseInt` gives back `NaN`, which means "not a number".

**METHOD:** `parseInt(text, 10)` turns the digits at the start of a string into a number. The 10 means ordinary decimal numbers.

## Chunk 2: ask until the menu has loaded
```ts
  await expect.poll(itemsShown).toBeGreaterThan(0);
  const everything = await itemsShown();
```
**SAY:** We hand our function to `expect.poll` and say the answer should be greater than zero. Once that passes, we ask one more time and keep the answer in `everything`.

**WHY:** On the first few tries the answer is `NaN`, and `NaN` is not greater than zero, so `expect.poll` waits and asks again. When the menu loads, the answer becomes forty and the check passes. Then reading is safe, because we waited first. And see the `await` in front of `expect.poll`. Without it, the test would move on before the asking had even started.

**METHOD:** `expect.poll` calls your function, runs the plain value check on the answer, and if it fails, waits and calls it again. It waits a tenth of a second, then a quarter, then half a second, then one second between tries, for five seconds in total.

## Chunk 3: the check no assertion has
```ts
  await screen.getByTestId('menu-search').fill('latte');
  await expect
    .poll(itemsShown, 'the search should narrow the menu')
    .toBeLessThan(everything);
```
**SAY:** We search for "latte". Then we poll until the number of items is less than everything we had before. The text in the middle is a message for the report.

**WHY:** This is the check from the start of the lecture. It does not care how many lattes there are, only that the list got shorter, so it survives the next menu change. The message is worth writing. If this fails, the report says "the search should narrow the menu" instead of a bare "expected less than", and whoever reads it knows what was meant.

## Chunk 4: poll two things at once
```ts
  const rows = screen.getByTestId('menu-list').getByRole('button');
  await screen.getByTestId('menu-search').fill('mocha');
  await expect
    .poll(
      async () => ({
        label: await itemsShown(),
        rows: await rows.count(),
      }),
      { timeout: 10_000 },
    )
    .toEqual({ label: 2, rows: 2 });
```
**SAY:** We describe every row in the list, then search for "mocha". Our question now returns two answers in one object: the number on the label, and the number of rows counted on the screen. We poll until it equals label two, rows two. And we give it ten seconds instead of five.

**WHY:** The label and the list update separately, so for a moment one can be new and the other old. Polling them together means we only pass when both agree, at the same moment. `rows.count()` on its own does not wait, but inside `expect.poll` it is asked again and again, so it does. The longer timeout is here only to show the option. Use it for a step you know is slow, and only on that one line.

**METHOD:** The second argument to `expect.poll` can be a message, or options: `timeout` in milliseconds, `intervals` for the gaps between tries, and `message`.

## Run
**SAY:** Run it on both phones. The menu loads, the list shrinks to the lattes, then to the two mochas. Green on both. In the report, the latte step shows our message as its title.

**SAY:** Now break it. I change the rows I expect from two to three. Red, after ten seconds this time, because of our timeout. The report shows the last answer it got: label two, rows two. You can see exactly which half of the question was wrong.

## Remember
- `expect.poll` makes a plain value check wait. Give it a function, never a value.
- Put `await` in front of it, or it never runs.
- Use it when no screen assertion fits, such as "fewer than" or two values together.
- Add a message so the report says what you meant.

## Exercise
Tap the Tea filter, `menu-filter-tea`. Use `expect.poll` with `itemsShown` to check that the number is less than `everything` and greater than zero. Then search for "chai" and poll until it is exactly 1.
