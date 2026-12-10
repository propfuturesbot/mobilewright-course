# 8.1 Tap, double tap and long press

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 7 min
- **Goal:** Tap, double tap and long-press an element, and know why a long press needs an explicit duration.
- **Analogy:** A doorbell. A quick press rings it once. Holding it down is a different message, and only counts if you hold long enough.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** A tester on your team writes a test for favourites. Hold your finger on a drink, and a star appears. The test passes on the iPhone. On the Android phone it opens the drink instead, every single time. Nobody changed the app. The test held the button, just not long enough. Today we learn the three kinds of press, and the one number that fixes that bug.

**SAY:** Think of a doorbell. A quick press rings it. Holding it down means something else, like "it's me, open up". But if you only hold it for a split second, the person inside just hears a normal ring. A phone works the same way. A short touch is a tap. A long touch is a long press. And the app decides where one ends and the other begins.

## Chunk 1: start on the menu, signed in
```ts
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
```
**SAY:** We skip the sign-in form. `openUrl` opens a deep link, a web address for our app. This one signs in the demo user and opens the menu. The next two lines tap an Open button, but only if one shows up within two seconds.

**WHY:** This lecture is about pressing, not about signing in, so we start where the action is. On an iPhone, a link opened from outside the app can make iOS ask "Open in Brew Stop?". Until someone taps Open, our app stays in the background and every next step fails. Android does not ask, so there `isVisible` just answers false after two seconds and we move on. That is why one test runs on both phones.

**METHOD:** `isVisible` answers yes or no. It never fails the test. With a `timeout` it keeps looking for that long first. Use it for things that may or may not appear, like this prompt. To check something that must appear, use `expect` instead.

## Chunk 2: the wrong long press
```text
await espresso.longPress();   // no duration: Android sees a tap
```
**SAY:** Here is the line most people write first. A long press with no options. On the iPhone it may work. On Android it opens the Espresso page, as if we had tapped.

**WHY:** React Native, which Brew Stop is built with, only counts a press as long after half a second. The default hold in the driver is shorter than that on Android, so the app hears a tap. This line is on screen only as a warning. It is not in our test file.

## Chunk 3: a long press that holds long enough
```ts
  const espresso = screen.getByTestId('menu-item-1');
  await espresso.longPress({ duration: 1000 });
  await expect(screen.getByLabel('Espresso, $3.00, favorite'))
    .toBeVisible();
```
**SAY:** We find the Espresso row by its test ID and keep it in a variable called `espresso`. Then we long-press it with a `duration` of one thousand milliseconds, one full second. Then we expect a row with the label "Espresso, three dollars, favorite" to be visible.

**WHY:** One second is comfortably past the half-second line on every phone, so both platforms see a long press. And look at how we check the star. The star is drawn as a symbol, but the app also puts the word "favorite" into the row's accessibility label, the text a screen reader speaks. Checking the label is steadier than hunting for a star character, and it also proves the app tells blind users about the favourite.

**METHOD:** `longPress` waits like `tap` does: the element must exist, be visible, be enabled and stop moving. Then it presses the centre and holds for `duration` milliseconds. Always pass a duration. The app, not Mobilewright, decides what counts as long.

## Chunk 4: press again to undo
```ts
  await espresso.longPress({ duration: 1000 });
  await expect(screen.getByLabel('Espresso, $3.00')).toBeVisible();
```
**SAY:** A second long press removes the favourite. Now we expect the plain label, "Espresso, three dollars", with no favourite at the end.

**WHY:** A test should leave the app the way it found it, so the next test does not start with a surprise star. And it proves the long press is a toggle, not just "always add". `getByLabel` matches the whole label exactly, so the old label with "favorite" on the end does not count as a match. The assertion keeps retrying until the app has redrawn the row.

## Chunk 5: a plain tap opens the drink
```ts
  await espresso.tap();
  await expect(screen.getByTestId('item-name'))
    .toHaveText('Espresso');
```
**SAY:** Now a normal `tap` on the same row. The Espresso page opens, and we expect its title to say "Espresso".

**WHY:** Same row, two different gestures, two different results. That is exactly what we want the test to prove: a short press opens, a long press marks. If both did the same thing, this test would catch it.

## Chunk 6: double tap, for apps that use it
```text
await screen.getByTestId('photo').doubleTap();   // e.g. zoom a photo, like a post
```
**SAY:** The third press is `doubleTap`: two quick taps on the centre of an element. Apps use it to zoom a photo or a map, or to like a post.

**WHY:** Brew Stop has no double-tap gesture, so there is nothing honest to test here, and this line is not in our test file. Do not use `doubleTap` to mean "tap twice to be safe". If a button needs two taps in your test, something is wrong, and a double tap would hide it. `doubleTap` waits for the element exactly like `tap` does.

## Run
**SAY:** Run it on both phones. Watch the Espresso row. The finger holds, and a star appears on the iPhone and on the Android phone. Hold again, the star goes. Then a quick tap, and the drink page opens. Two green results.

**SAY:** If you want to see the bug from the start of this lecture, delete the duration from the first long press and run it again. The Android run goes red: it opened the drink page instead of showing the star.

## Remember
- `tap` is a short press, `longPress` is a hold, `doubleTap` is two quick taps.
- Always give `longPress` a `duration`. One second is safe on both phones.
- Check the result the app shows, like the "favorite" in the label, not just that the press happened.

## Exercise
Long-press the Latte row (`menu-item-5`) to make it a favourite, then search for "latte" in `menu-search`. Check that the row with the label "Latte, $4.00, favorite" is still visible after the search.
