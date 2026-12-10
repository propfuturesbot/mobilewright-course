# 8.9 Multi-touch and coordinates: the last resort

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 6 min
- **Goal:** Tap a screen position with `screen.tap(x, y)` and draw a custom finger path with `screen.gesture`, safely, and know why they are a last resort.
- **Analogy:** Giving directions by GPS coordinates instead of a street address. It works, but only if you are sure the map has not moved.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** One day you will meet something with no test ID and no label. A game board, a signature box, a map. Someone on the team says "just tap at x 200, y 780". It works on their phone. On the next phone, with a different screen size, it taps the wrong thing, and the test is green while checking nothing. Coordinates are powerful, and they are the easiest way to write a test that lies.

**SAY:** Think of sending a friend to a café. "Brew Stop, 12 Market Street" works even if they rebuild the road. GPS coordinates work too, but only if you are sure exactly where the café is today. Locators are the street address. Coordinates are the GPS. Today we use the GPS, and we make sure the map is right before we do.

## Chunk 1: start on the menu
```ts
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
```
**SAY:** Both tests start on the menu. The deep link signs in the demo user, and we tap Open if the iPhone asks for it.

**WHY:** On an iPhone, iOS may ask "Open in Brew Stop?" before our app comes to the front, and nothing works until someone taps Open. Android does not ask, so `isVisible` answers false after two seconds and the test carries on.

## Chunk 2: the wrong way
```text
await screen.tap(200, 780);   // a guess: right on one phone, wrong on the next
```
**SAY:** This is the hard-coded tap. Two hundred points across, seven hundred and eighty down.

**WHY:** It fails in two ways. Phones have different sizes, so on another phone that spot is a different button, or nothing. And `screen.tap` does not wait. A locator's `tap` waits for the element to exist, be visible, be enabled and stop moving. `screen.tap` just touches the glass, right now, even if the app is still loading. This line is not in our test file.

## Chunk 3: find the spot first
```ts
  const cartTab = screen.getByTestId('tab-cart');
  await expect(cartTab).toBeVisible();
  const box = await cartTab.boundingBox();
```
**SAY:** We use a locator to find the Cart tab, wait until it is visible, and read its `boundingBox`: its position and size on this phone.

**WHY:** This is checking the map before using the GPS. We let Mobilewright find the element and tell us where it is, on whatever phone we are running on. The assertion does the waiting that `screen.tap` will not do.

## Chunk 4: tap the centre
```ts
  await screen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await expect(screen.getByTestId('cart-title'))
    .toHaveText('Your cart');
```
**SAY:** We tap at the centre of the box: the left edge plus half the width, and the top edge plus half the height. Then we expect the cart title.

**WHY:** In real life you would just write `cartTab.tap()`, which does all of this for you. We do it by hand here so you see the safe recipe: get the coordinates from a locator, never from a guess. You will need this recipe for the cases that really have no element, like a spot inside a drawing area.

**METHOD:** `screen.tap(x, y)`, `screen.doubleTap(x, y)` and `screen.longPress(x, y, duration)` touch a point on the screen, measured in points from the top-left corner. None of them wait.

## Chunk 5: measure where the finger starts
```ts
  const row = screen.getByTestId('menu-item-4');
  await expect(row).toBeVisible();
  const before = await row.boundingBox();
  const x = before.x + before.width / 2;
  const y = before.y + before.height / 2;
```
**SAY:** The second test draws a finger path of its own. We find the Cappuccino row, wait for it, read its box, and work out its centre as `x` and `y`.

**WHY:** The same recipe as before. The path will start on this row, wherever it is on this phone. We also keep the box as `before`, so we can prove afterwards that the list moved.

## Chunk 6: draw the path
```ts
  await screen.gesture({
    pointers: [[{ x, y, time: 0 }, { x, y: y - 150, time: 800 }]],
  });
```
**SAY:** `screen.gesture` takes a list of `pointers`. Each pointer is one finger, and each finger is a list of points with a `time`. Here we have one finger. It starts at the centre of the row at time zero, and moves one hundred and fifty points up, arriving at eight hundred milliseconds.

**WHY:** This is the most flexible gesture in Mobilewright. Add a second list of points and you have two fingers, which is how you pinch to zoom a map or rotate a photo. Brew Stop has nothing to pinch, so we draw one slow finger, which is a gentle drag. Use `gesture` only when no other action can make the movement you need, because every number in it is yours to get right.

**METHOD:** `screen.gesture` puts the finger down on the first point, moves through each next point at its time, and lifts at the last. It does not wait for anything.

## Chunk 7: prove the list moved
```ts
  const after = await row.boundingBox();
  expect(after.y).toBeLessThan(before.y);
```
**SAY:** We read the row's box again and expect it to be higher on the screen than before.

**WHY:** A gesture gives no feedback of its own. It cannot fail because "nothing happened", so without this check the test would pass even if the drag missed the list entirely. That is exactly the lying test from the hook. Always follow a coordinate action with a check of what it was supposed to do.

## Run
**SAY:** Run both tests on both phones. In the first, the Cart tab is tapped at a different spot on each phone, because the phones are different sizes, and the cart opens on both. In the second, the list creeps up under an invisible finger and stops. Four green results.

## Remember
- `screen.tap(x, y)` and `screen.gesture` do not wait. Wait with an assertion first.
- Never guess coordinates. Get them from a locator's `boundingBox`.
- After a coordinate action, check what it was supposed to do.
- If a locator action can do it, use the locator action.

## Exercise
Using `boundingBox` and `screen.longPress(x, y, 1000)`, long-press the centre of the Espresso row (`menu-item-1`). Then check that the row with the label "Espresso, $3.00, favorite" is visible. Compare your test with the one-line `longPress` from lecture 8.1, and write down which you would keep.
