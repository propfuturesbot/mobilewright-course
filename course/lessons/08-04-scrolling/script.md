# 8.4 Scrolling to an element

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 6 min
- **Goal:** Reach an element further down a long list with `scrollIntoViewIfNeeded`, in either direction, and know why a plain tap cannot find it.
- **Analogy:** Looking for a book on a long library shelf. You walk along it until the book is in front of you, and you stop as soon as it is.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Your menu test taps Espresso, the first drink, and it passes. So you copy it to tap Scone, the last item, and it fails with "no matching element found". Scone is right there in the app. You can scroll down and see it. So why can't the test find it? Because when the test looked, Scone did not exist yet.

**SAY:** Think of a long shelf in a library. You know the book is on it somewhere. You do not stand at the start and shout for it. You walk along the shelf, looking, and you stop the moment the book is in front of you. If you reach the end and it is not there, you give up. That is exactly what we will ask Mobilewright to do.

## Chunk 1: start on the menu
```ts
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
```
**SAY:** The deep link signs in the demo user and opens the menu. Then we tap Open if the iPhone asks for it.

**WHY:** We start straight on the menu so the test is only about scrolling. On an iPhone, iOS may stop and ask "Open in Brew Stop?", and our app stays hidden until we tap Open. Android does not ask, so `isVisible` answers false after two seconds and we carry on.

## Chunk 2: why a tap alone fails
```text
await screen.getByTestId('menu-item-212').tap();   // fails: Scone is not on screen yet
```
**SAY:** This is the line from the hook. Tap Scone straight away. It waits five seconds, then fails with "no matching element found".

**WHY:** Long lists on phones are lazy. Brew Stop's menu has forty items, but the app only builds the rows near the screen. The rest are built as you scroll. So Scone is not hidden off screen. It is not there at all, and `tap` can wait as long as it likes. Waiting does not scroll. This line is not in our test file.

## Chunk 3: wait for the list to load
```ts
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('40 items');
```
**SAY:** Before we scroll, we expect the count line to say "40 items". While the menu loads, it says "Loading menu".

**WHY:** Scrolling is one of the few actions that does not wait for the app. It starts swiping at once. If the list is still loading, those swipes move nothing, and we waste our attempts. So we wait for the list first, with an assertion, which does wait. Then we scroll.

## Chunk 4: scroll until Scone is on screen
```ts
  const scone = screen.getByTestId('menu-item-212');
  await scone.scrollIntoViewIfNeeded({ maxSwipes: 15 });
  await expect(scone).toBeVisible();
```
**SAY:** We describe Scone by its test ID, `menu-item-212`. Then `scrollIntoViewIfNeeded` swipes up the list, one swipe at a time, until Scone is on screen. We allow up to fifteen swipes. Then we expect it to be visible.

**WHY:** This is the walk along the shelf. After every swipe, it looks again. The moment Scone is fully on screen, it stops. And the words "if needed" matter: if Scone were already visible, it would not swipe at all, so this line is safe to put before any tap. We raise `maxSwipes` from ten to fifteen because forty rows is a long walk on a small phone. If it still has not found it after fifteen swipes, it fails with a clear message, so a missing item never hangs your test.

**METHOD:** `scrollIntoViewIfNeeded` swipes up by default, which moves the content down the list. `maxSwipes` is how many tries it gets. It is the right tool whenever you need something in a list and you do not know how far away it is.

## Chunk 5: scroll back the other way
```ts
  const espresso = screen.getByTestId('menu-item-1');
  await espresso.scrollIntoViewIfNeeded({
    direction: 'down',
    maxSwipes: 15,
  });
  await expect(espresso).toBeVisible();
```
**SAY:** Now we go back to the top for Espresso, the first item. This time we pass `direction: 'down'`, so it swipes down and the list moves back up.

**WHY:** When Mobilewright cannot find the element at all, it has no idea which way to look, so it uses the direction you give it. We are at the bottom of the list, so we tell it to look upwards. If it can see the element but only partly, it works out the direction for itself.

## Chunk 6: scroll, then tap
```ts
  await scone.scrollIntoViewIfNeeded({ maxSwipes: 15 });
  await scone.tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Scone');
```
**SAY:** The pattern you will use most. Scroll to Scone, tap it, and expect the drink page to say "Scone".

**WHY:** Scroll first, then act. Notice that we reuse the same `scone` locator from before. A locator is a description, not a saved element, so it finds Scone again in the list as it is now, after all our scrolling.

## Run
**SAY:** Run it on both phones and watch the menus. They scroll down in big steps, stop exactly when Scone appears, scroll back to Espresso, then down again and open Scone. The iPhone and the Android phone are different heights, so they need a different number of swipes. We never said how many. That is why this works on both.

## Remember
- Long lists only build the rows near the screen. A tap cannot find a row that was never built.
- Use `scrollIntoViewIfNeeded` before acting on anything far down a list.
- Scrolling does not wait for the app, so wait for the list with an assertion first.
- Use `direction: 'down'` to look back up the list, and `maxSwipes` for long lists.

## Exercise
Tap the Tea filter (`menu-filter-tea`) and wait for `menu-count` to say "12 items". Then scroll to London Fog, the last tea (`menu-item-112`), tap it, and check that `item-name` says "London Fog".
