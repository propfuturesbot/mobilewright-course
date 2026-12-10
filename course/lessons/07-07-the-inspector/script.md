# 7.7 The Inspector

- **Section:** 7 Locators
- **Type:** demo
- **Length:** 6 min
- **Goal:** Open the Mobilewright Inspector, pick any element on a real phone screen, copy its recommended locator, and spot locators that match more than one element.
- **Analogy:** The Inspector is an X-ray of the screen: you see the bones the test will grab, not just the skin the user sees.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** You want to tap the Bakery filter. Does it have a test ID? What is its label? Is the name "Bakery" or "Show Bakery"? You could open the app's source code and search. You could guess, run the test, and wait for it to fail. Or you could point at the button on the screen and have Mobilewright tell you. That is the Inspector.

**SAY:** Think of an X-ray at the doctor. From the outside you see skin. On the X-ray you see the bones underneath, the parts that actually hold things together. Your eyes see the app's pixels. The Inspector shows the elements underneath, with the IDs, labels and roles your test will use.

## Chunk 1: start the Inspector
```bash
npx mobilewright inspect
```
**SAY:** Start your iPhone simulator or Android emulator, with Brew Stop open. Then in the terminal, run `npx mobilewright inspect`. It prints an address on your own computer and opens it in your browser.

**WHY:** The Inspector talks to the same phones your tests use, so what you see in it is what your tests will see. That is the point. A locator you find here is not a guess. If the browser doesn't open by itself, copy the address from the terminal. And if that port is busy, add `--port` with another number.

## Chunk 2: pick a device and an element
```text
Select a device   →   iPhone 16
Click the Bakery button on the screenshot
```
**SAY:** At the top, choose a device. You get a picture of its screen, and next to it a list of every element on that screen. Now sign in on the phone, so we are on the menu, and press Refresh in the Inspector. Click the Bakery filter on the picture. It lights up, and its details open.

**WHY:** The picture is a snapshot, not a live video. When the app changes, press Refresh, or turn on auto refresh, before you trust what you see. Picking on the picture is fastest. Picking in the list is better for small or hidden elements that are hard to click on.

## Chunk 3: read the recommended locator
```text
getByTestId('menu-filter-bakery')        recommended
getByRole('button', { name: 'Show Bakery' })
getByLabel('Show Bakery')
```
**SAY:** Under "Locator Strategies" you see every way to find this element, best first. At the top, the test ID, `menu-filter-bakery`. Then a role with a name, then a label. Notice the name is "Show Bakery", not "Bakery". The Inspector just saved us a failed test run.

**WHY:** The order is the same priority this course teaches: test ID, then role, then label, then text. The Inspector picks the most stable one it can. Under that list there are Properties, the raw values the phone reported, like the type and the label. When a locator surprises you, the properties tell you why.

**METHOD:** Each strategy has a copy button. It copies the locator, like `getByTestId('menu-filter-bakery')`. Paste it after `screen.` in your test.

## Chunk 4: paste it into the test
```ts
  await screen.getByTestId('menu-filter-bakery').tap();
  await expect(screen.getByTestId('menu-count')).toHaveText('12 items');
```
**SAY:** In the test, after signing in, we paste the locator and tap it. Then we check the count says twelve items, because Brew Stop has twelve bakery items.

**WHY:** We copied, we didn't type. A typo in a locator is one of the most common reasons a new test fails, and copying removes it. The assertion then proves the tap really chose Bakery, and not some other button that happened to match.

## Chunk 5: a row, then the drink screen
```ts
  await screen.getByTestId('menu-item-205').tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Cinnamon Roll');
  await expect(screen.getByTestId('item-price')).toHaveText('$3.00');
```
**SAY:** Back in the Inspector, press Refresh, and click the Cinnamon Roll row. It recommends `menu-item-205`. We paste it and tap. Then tap the row on the phone, refresh again, and click the name and the price. They are `item-name` and `item-price`. We check both.

**WHY:** Notice the rhythm: move the phone to a screen, refresh, pick, copy. One screen at a time. Don't try to guess the next screen's locators from the current one. Each screen has its own elements.

## Chunk 6: spot a duplicate
```text
getByRole('text', { name: 'Bakery' }).nth(3)        dup
```
**SAY:** Now switch the device to the Android phone, refresh, and click the small grey word "Bakery" under a row. There is no test ID on it, so the Inspector suggests a role, `text`, with the name "Bakery", and puts `.nth` and a number on the end. Next to it there is a small "dup" marker. Hover over it and it says that multiple elements share this locator.

**WHY:** On Android, every bakery row prints the word "Bakery", and so does the filter button, so that locator matches more than a dozen elements. The Inspector adds `.nth` to point at the one you clicked, and the number you see depends on which row you clicked, but that is the seat number from the last lecture. It breaks when the order changes. When you see "dup", don't copy. Click the row around it instead, which has its own test ID. On the iPhone you won't even find this word, because the row hides the words inside it. That is the iPhone difference we met two lectures ago, now visible on screen.

## Run
**SAY:** Close the Inspector with Control C, then run the test on both phones. Both tap Bakery, open Cinnamon Roll and check the price. Every locator in this test came from the Inspector, so none of them were guessed.

## Remember
- `npx mobilewright inspect` shows what your tests see, on the real phone.
- Refresh after the app changes. The picture is a snapshot.
- The first strategy is the recommended one: test ID, then role, then label, then text.
- A "dup" marker means the locator matches several elements. Pick a parent with an ID instead.

## Exercise
With the Inspector, find locators for the "Add to cart" button, the Tea filter and the third menu row. Then write a test that uses all three, and run it on both phones.
