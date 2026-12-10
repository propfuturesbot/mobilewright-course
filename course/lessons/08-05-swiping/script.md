# 8.5 Swiping

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 6 min
- **Goal:** Swipe on an element with `locator.swipe`, swipe the screen with `screen.swipe`, and control the direction, distance and speed.
- **Analogy:** Flicking through a magazine versus turning one page slowly with a finger. Same hand, different speed, very different result.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Some things on a phone only happen when you swipe. You pull a list to scroll it, slide a card away, or flick through photos. In the last lecture, Mobilewright swiped for us, as many times as it needed, to find one item. But sometimes the swipe itself is the thing you are testing. Does the list scroll? Does the card slide? Then you need to swipe yourself, and say exactly how.

**SAY:** Think of a magazine. Flick it with your thumb and twenty pages fly past. Push one page slowly with your finger and you turn exactly one. Same hand, same direction. The speed and the distance change everything. A swipe on a phone works the same way.

## Chunk 1: start on the menu
```ts
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
```
**SAY:** Both tests start the same way. The deep link signs in the demo user and opens the menu, and we tap Open if the iPhone asks.

**WHY:** Swiping is what we are testing, so we skip the sign-in form. On an iPhone, iOS may ask "Open in Brew Stop?" before our app comes to the front, and we must tap Open or nothing else works. On Android there is no question, so `isVisible` answers false after two seconds.

## Chunk 2: wait for the list before swiping
```ts
  const list = screen.getByTestId('menu-list');
  const espresso = screen.getByTestId('menu-item-1');
  await expect(espresso).toBeVisible();
```
**SAY:** Two locators: the whole menu list, and the Espresso row, which is the first row. We expect Espresso to be visible before we do anything.

**WHY:** The menu loads for a moment. This assertion waits for it, and it also proves where we start: Espresso is on screen. Without a known starting point, the check after the swipe would prove nothing.

## Chunk 3: swipe on an element
```ts
  await list.swipe({ direction: 'up' });
  await expect(espresso).toBeHidden();
```
**SAY:** We swipe up on the list. Then we expect Espresso to be hidden, because it scrolled off the top.

**WHY:** "Up" means the finger moves up the screen, which pulls the content up, so you see items further down. That is the opposite of what some people expect, so say it out loud the first time. We swipe on the list locator, not on the screen, because the swipe then starts from the middle of the list. If a list sits in only part of the screen, a swipe from the screen's centre could land on a header, and nothing would scroll.

**METHOD:** `locator.swipe` waits for the element to be ready, like `tap`, then swipes from its centre in the direction you give: up, down, left or right. It is the one to use for an element you can name, like a list, a carousel or a card.

## Chunk 4: measure a row before the swipe
```ts
  const cappuccino = screen.getByTestId('menu-item-4');
  await expect(cappuccino).toBeVisible();
  const before = await cappuccino.boundingBox();
```
**SAY:** In the second test we want a small, exact swipe. To prove it, we pick the Cappuccino row, the fourth one, wait for it, and read its `boundingBox`: where it is on the screen and how big it is.

**WHY:** A small scroll does not hide anything, so `toBeHidden` cannot prove it. What does change is the row's position. So we write down where it is before, and compare after. Reading a value like this is fine when the thing you care about is a number, like a position.

**METHOD:** `boundingBox` waits for the element to be visible, then returns its `x`, `y`, `width` and `height` in screen points.

## Chunk 5: swipe the screen, with distance and speed
```ts
  await screen.swipe('up', { distance: 150, duration: 800 });
```
**SAY:** Now we swipe the whole screen up, by one hundred and fifty points, over eight hundred milliseconds.

**WHY:** This is the slow page turn. A short distance moves only a little. A long duration makes it a drag, not a flick, so the list does not keep sliding after the finger lifts. If we left the options out, the swipe would cover half the screen at full speed, and the list would fly on by an amount nobody can predict.

**METHOD:** `screen.swipe` takes a direction and options: `distance` in points, `duration` in milliseconds, and `startX` and `startY` for where to start. By default it starts in the middle of the screen. It does not wait for anything, so make sure the screen is ready first, like we did.

## Chunk 6: the row moved up
```ts
  const after = await cappuccino.boundingBox();
  expect(after.y).toBeLessThan(before.y);
```
**SAY:** We read the box again, and expect the new `y`, the distance from the top of the screen, to be smaller than before. Smaller means higher up.

**WHY:** We compare, instead of expecting an exact number, because one hundred and fifty points of finger movement does not scroll exactly one hundred and fifty points on every phone. The list may resist a little at the start of a drag. "It moved up" is the behaviour we care about, and it is true on both phones.

## Run
**SAY:** Run both tests on both phones. In the first, the list flies up and Espresso disappears. In the second, watch closely: the list creeps up by about two rows and stops dead. Same direction, very different swipe. Four green results.

## Remember
- "Up" moves the finger up, so the list shows items further down.
- `locator.swipe` starts on the element. `screen.swipe` starts in the middle of the screen.
- `distance` and `duration` turn a flick into a controlled drag.
- To find something in a list, use `scrollIntoViewIfNeeded`. Swipe yourself only when the swipe is what you test.

## Exercise
At the end of the first test, bring Espresso back with `scrollIntoViewIfNeeded({ direction: 'down' })` and expect it to be visible. Add a comment explaining why that is safer than writing `list.swipe({ direction: 'down' })` a fixed number of times.
