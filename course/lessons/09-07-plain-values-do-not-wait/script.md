# 9.7 Plain value assertions do not wait

- **Section:** 9 Assertions and auto-waiting
- **Type:** demo
- **Length:** 5 min
- **Goal:** Use `toBe`, `toEqual`, `toMatch` and `toBeCloseTo` on values you have read, and avoid the bug of reading before the screen is ready.
- **Analogy:** Reading a value is taking a photo of the kettle. The photo will never show it boiling, however long you stare at it.
- **Mobilewright:** 1.0.1
- **Device-verified:** no
- **Break:** `toBeCloseTo(1)` → `toBeCloseTo(0.5)`

## Hook
**SAY:** Brew Stop has a rule: a Large drink costs exactly one dollar more than a Small. Nobody wants to write that test with a fixed price for every drink. You want to read the two prices, do the sum, and check the difference. That means reading values off the screen. And reading is where a very common bug hides.

**SAY:** Think of a kettle. If you take a photo of it the moment you switch it on, the photo shows cold water. You can look at that photo for an hour and it will never boil. Reading a value from the screen is taking a photo. An assertion on the screen is watching the kettle. Once you have a photo, nothing you do to it will wait for the water.

## Chunk 1: the photo taken too early, which is the wrong way
```text
await screen.getByTestId('login-submit').tap();
const count = await screen.getByTestId('menu-count').getText();
expect(count).toBe('40 items');          // fails: it read "Loading menu…"
```
**SAY:** This is the bug. We tap Sign in, read the count line straight away, and check that it is "40 items". It fails, and the report says it received "Loading menu".

**WHY:** `getText` waits for the element to be visible, and then reads it once. The count line is visible the moment the menu appears, it just says "Loading menu" for a moment. So we took our photo too early. And `expect` on a plain string cannot wait, because a string never changes. On a fast phone this sometimes passes, which is worse, because then it fails one day in ten. This code is on screen only as a warning. It is not in our test file.

## Chunk 2: wait first, then read
```ts
  const price = screen.getByTestId('item-price');
  await expect(screen.getByTestId('item-name')).toHaveText('Latte');
  const small = await price.getText();
  expect(small).toMatch(/^\$\d+\.\d{2}$/);
```
**SAY:** We have signed in and tapped the Latte row. We store the price locator. Then we wait, with a screen assertion, until the item name says "Latte". Only then do we read the price into `small`. Last, we check that `small` looks like a price: a dollar sign, a number, a dot and two digits.

**WHY:** This is the fix for the bug above: watch the kettle first, then take the photo. The screen assertion waits until the Latte screen is fully drawn, so the price we read belongs to the Latte and not to the screen before it. And look at the last line. No `await`. That is the sign of a plain value assertion. It checks once, instantly, and never waits.

**METHOD:** `toMatch` checks a string against a pattern. It is the plain value cousin of `toHaveText` with a pattern, but it does not retry.

## Chunk 3: a change you must wait for
```ts
  await screen.getByTestId('item-size-large').tap();
  await expect(price).not.toHaveText(small);
  const large = await price.getText();
```
**SAY:** We tap Large. Then we wait until the price is no longer the small price. Then we read it again, into `large`.

**WHY:** This is the same bug, in its sneaky form. The app redraws the price a moment after the tap. If we read straight away, we might get the old price on a slow phone, and the new price on a fast one. That is a test that fails one day in ten. Waiting for "not the old text" is how we say "wait until it has changed", without knowing the new price in advance.

## Chunk 4: do the sum, then check it
```ts
  expect(toNumber(large) - toNumber(small)).toBeCloseTo(1);
  expect([small, large]).toEqual(['$4.00', '$5.00']);
```
**SAY:** `toNumber` is a tiny helper at the top of the file that removes the dollar sign. We subtract the small price from the large price and expect the result to be close to one. Then we check both prices together against a list.

**WHY:** This is where plain values shine. No screen assertion can do arithmetic. We use `toBeCloseTo` and not `toBe` because computers store money as binary fractions, and a sum like 0.1 plus 0.2 is not exactly 0.3. `toBe` would fail on that, `toBeCloseTo` does not. And for the list we use `toEqual`, not `toBe`. `toBe` asks "is this the very same thing", and two lists are never the same thing. `toEqual` asks "do they hold the same values".

**METHOD:** The plain value assertions include `toBe`, `toEqual`, `toMatch`, `toContain`, `toBeGreaterThan`, `toBeLessThan`, `toBeCloseTo` and `toBeTruthy`. They are all instant. Use them only on values that will not change any more.

## Run
**SAY:** Run it on both phones. The Latte screen opens, the price shows four dollars, then Large is tapped and it jumps to five. The test reads both, does the sum and passes on both phones.

**SAY:** Now break it. I change the expected difference from one to a half. Red, straight away. No five second wait this time, because a plain value assertion knows the answer the moment it looks. The report says it expected 1 to be close to 0.5. It did not even need to look at the phone again.

## Remember
- Plain value assertions check once and never wait. They have no `await`.
- Wait with a screen assertion first, then read, then check the value.
- After an action changes something, wait for the change before you read again.
- `toEqual` for lists and objects, `toBeCloseTo` for money and other decimals.

## Exercise
Open the Butter Croissant, `menu-item-201`. Read its Small price, tap Medium, wait for the price to change, read it, and check that Medium costs fifty cents more.
