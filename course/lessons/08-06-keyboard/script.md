# 8.6 The keyboard

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 5 min
- **Goal:** Check whether the on-screen keyboard is showing, hide it before tapping something it could cover, and test that the app closes it itself.
- **Analogy:** A delivery van parked across your driveway. Your car is fine, the road is fine, but you cannot get out until the van moves.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Here is a failure that confuses everyone the first time. The test types in the search box, then taps the Settings tab at the bottom. On the iPhone it passes. On Android, the Settings screen never opens, and the report says the tap happened. It did happen. It landed on the letter "B" of the keyboard, which had popped up and covered the tab bar.

**SAY:** Think of a delivery van parked across your driveway. Your car works. The road is clear. But you cannot drive out until the van moves. The keyboard is that van. It does nothing wrong, it just sits in front of the thing you want to reach. So before we drive out, we ask it to move.

## Chunk 1: start on the menu
```ts
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
```
**SAY:** The deep link signs in the demo user and opens the menu. Then we tap Open if the iPhone shows its "Open in Brew Stop?" prompt.

**WHY:** On an iPhone, iOS may ask before it hands the link to our app, and our app stays hidden until someone taps Open. Android does not ask, so `isVisible` simply answers false after two seconds. This way the same lines work on both phones.

## Chunk 2: type, and let the app react
```ts
  await screen.getByTestId('menu-search').fill('latte');
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('6 items');
```
**SAY:** We fill the search box with "latte". Then we expect the count to say "6 items". Typing in a field opens the keyboard.

**WHY:** Here is the tricky part. On Android, the keyboard slides up a moment after `fill` has finished. If we tried to hide it on the very next line, there might be nothing to hide yet, and then it pops up anyway and covers the tab bar. The assertion gives the app time to react to our typing, and by then the keyboard has come up. It is also a real check: the search worked.

## Chunk 3: hide it, and make sure it is gone
```ts
  await screen.keyboard.hide();
  await expect.poll(() => screen.keyboard.isVisible()).toBe(false);
```
**SAY:** `screen.keyboard.hide` closes the keyboard. Then we wait until `screen.keyboard.isVisible` says false.

**WHY:** This is moving the van. `hide` does nothing if no keyboard is showing, so it is safe on a phone where the keyboard never opened, like a simulator with a computer keyboard attached. The second line uses `expect.poll`, which calls our function again and again until it returns false. The keyboard slides away with an animation, so one quick look could still see it.

**METHOD:** `screen.keyboard.isVisible()` answers whether the on-screen keyboard is showing right now. It does not wait. `screen.keyboard.hide()` closes it, and fails if the keyboard refuses to go. `expect.poll` turns any yes-or-no question into an assertion that retries.

## Chunk 4: now the tab bar is reachable
```ts
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-title')).toBeVisible();
```
**SAY:** We tap the Settings tab, and expect the Settings title to be visible.

**WHY:** With the keyboard gone, the tap lands on the tab, not on a key. Notice that `tap` could not save us on its own. Its checks are about the element: it exists, it is visible, it is enabled. The tab bar was all of those. It was just covered. A rule worth keeping: hide the keyboard before you tap anything low on the screen.

## Chunk 5: when the app closes it for you
```ts
  await screen.getByTestId('settings-name').fill('Asha');
  await screen.getByTestId('settings-save').tap();
  await expect(screen.getByTestId('settings-saved'))
    .toHaveText('Name saved');
  await expect.poll(() => screen.keyboard.isVisible()).toBe(false);
```
**SAY:** Our second test opens Settings with `brewstop://settings`, the same way. We type a new display name, "Asha", and tap Save name. We expect "Name saved", and then we expect the keyboard to be closed.

**WHY:** Brew Stop closes the keyboard itself when you save, like most good forms. So here we do not hide it. We check that the app did. If a developer removes that line from the app, the user is left staring at a keyboard, and this test catches it. The Save button sits high on the screen, so the keyboard cannot cover it, and we tap it straight after typing.

## Run
**SAY:** Run both tests on both phones. In the first, watch the keyboard come up as "latte" is typed, slide away, and then the Settings tab opens. In the second, the keyboard closes the moment Save is tapped, on both phones.

**SAY:** Want to see the original bug? Delete the two keyboard lines from the first test and run it on Android. The Settings title never shows, and the screenshot in the report shows the keyboard sitting on top of the tab bar.

## Remember
- The keyboard can cover buttons near the bottom, and a tap then lands on a key.
- On Android the keyboard opens a moment after `fill` returns. Let the app react before you hide it.
- `screen.keyboard.hide()` is safe to call when no keyboard is showing.
- If the app should close the keyboard, assert it with `expect.poll` and `isVisible`.

## Exercise
On the sign-in form (`brewstop://login`), fill the email field, then wait until the keyboard is showing with `expect.poll(() => screen.keyboard.isVisible()).toBe(true)`. Run it on the iPhone simulator with the computer keyboard connected and see what happens. Then explain in a comment why our lecture's test hides the keyboard instead of first waiting for it to appear.
