# 8.8 Reading values: getText, getValue and count

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 5 min
- **Goal:** Read text, field values and counts from the screen when the test needs the number or the words, and use an assertion instead when it only needs a check.
- **Analogy:** Writing down the meter reading before the plumber starts, so you can compare it afterwards.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Sooner or later you will want to grab some text from the screen and look at it yourself. Read the price, then compare it with something. That is sometimes exactly right, and sometimes the cause of a flaky test. In the next four minutes you will see three cases where reading is right, and the rule that tells you when it is not.

**SAY:** Think of the water meter before a plumber starts work. You write the number down. You do not care what the number is. You care whether it changed when the job is done. That is when you read a value in a test: to remember it for later.

## Chunk 1: read the price, then compare
```ts
  const price = screen.getByTestId('item-price');
  const smallPrice = await price.getText();
  await screen.getByTestId('item-size-large').tap();
  await expect(price).not.toHaveText(smallPrice);
```
**SAY:** Our first test opens the Latte page with `brewstop://item/5`, tapping Open if the iPhone asks, as in every lecture of this section. We read the price with `getText` and keep it as `smallPrice`. We tap Large. Then we expect the price to no longer have that text.

**WHY:** This is the meter reading. We do not hard-code four dollars, because the test is not about the price list, it is about the size changing the price. If the café raises its prices, this test still passes, and it should. And the last line is an assertion, not a read, so it waits for the price to update.

**METHOD:** `getText` waits until the element is visible, then returns its text once. It does not keep checking.

## Chunk 2: the wrong way to compare
```text
expect(await screen.getByTestId('menu-count').getText()).toBe('40 items');   // flaky
```
**SAY:** Here is the trap. Read the count line, then compare it with "40 items".

**WHY:** The menu says "Loading menu" for a moment first. `getText` reads once, gets "Loading menu", and the test fails, but only on fast phones. A read is a photo of one instant. `expect` on the locator, with `toHaveText`, is a video: it keeps looking until the text is right. When you only want to check text, always use the assertion. This line is not in our test file.

## Chunk 3: remember a value to put it back
```ts
  const nameField = screen.getByTestId('settings-name');
  const originalName = await nameField.getValue();
```
**SAY:** The second test opens Settings, the same way. We read the Display name field with `getValue`, and keep it as `originalName`.

**WHY:** We are about to rename the user, and a good test cleans up after itself. To put the name back, we need to know what it was. That is a perfect reason to read.

**METHOD:** `getValue` returns what is typed in a field, like a text input. `getText` returns the words an element shows. For text fields, use `getValue`.

## Chunk 4: change it, then restore it
```ts
  await nameField.fill('Asha');
  await screen.getByTestId('settings-save').tap();
  await expect(screen.getByTestId('settings-saved'))
    .toHaveText('Name saved');

  await nameField.fill(originalName);
  await screen.getByTestId('settings-save').tap();
  await expect(nameField).toHaveValue(originalName);
```
**SAY:** First we rename the user to Asha, save, and check for "Name saved". Then we fill the field with the original name, save again, and expect the field to hold the original name.

**WHY:** The read gave us the value, and the check is still an assertion, `toHaveValue`, which retries. Read to remember, assert to check. That pairing is the habit to build.

## Chunk 5: read the count before
```ts
  const cartTab = screen.getByTestId('tab-cart');
  await expect(cartTab).toHaveText(/^Cart \(\d+\)$/);
  const itemsBefore = Number(
    (await cartTab.getText()).match(/\d+/)?.[0],
  );
```
**SAY:** The third test opens the cart with two items in it, using `brewstop://cart?add=1,201`. The Cart tab at the bottom shows how many items are in the cart, like "Cart (2)". First we wait until the tab shows a number. Then we read its text and pull the number out of it.

**WHY:** We wait first, with an assertion and a pattern, because a read does not wait. If we read too early we might get plain "Cart" from before the items arrived. And we read the number instead of writing "2", because the test is about adding one, not about how the cart started. You might think of counting the cart's lines instead. Try it on an iPhone and you will see every line counted twice, because the iPhone reports each piece of React Native text two times. The tab's number is the same on both phones, so we read that.

**METHOD:** `getText` returns the element's text once, right now, after waiting only for the element to be visible. `match` with a pattern pulls out the digits, and `Number` turns "2" into the number 2.

## Chunk 6: add one, expect one more
```ts
  await device.openUrl('brewstop://item/5');
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await screen.getByTestId('item-add').tap();

  await expect(cartTab).toHaveText(`Cart (${itemsBefore + 1})`);
```
**SAY:** We open the Latte page, answer the iPhone's Open prompt if it shows, and tap Add to cart. Then we expect the Cart tab to show one more than before.

**WHY:** The second deep link can show the iPhone prompt again, so we answer it again, with the same `open` locator. And the last line puts it all together: the number came from a read, and the check is `toHaveText`, which keeps looking until the tab shows the new count.

## Run
**SAY:** Run all three on both phones. Watch the Latte price change when Large is tapped. Watch the name switch to Asha and back. Watch the Cart tab go from two to three. Six green results.

## Remember
- Read a value when you need it later: to compare, to restore, or to count from.
- To check a value, use an assertion. A read is a photo; an assertion is a video.
- A read does not wait for the value you want. Wait for the screen first, then read.

## Exercise
On the menu, read the text of `menu-count` once the list has loaded, by waiting for `menu-list` to be visible first. Then tap the Bakery filter (`menu-filter-bakery`) and assert that `menu-count` no longer has the text you read.
