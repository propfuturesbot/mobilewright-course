# 8.7 Hardware buttons and Back

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 6 min
- **Goal:** Press hardware buttons with `pressButton`, use `goBack` on Android, and write one Back helper that works on both phones.
- **Analogy:** Leaving a building. In one building there is an exit door in every corridor. In the other, you walk back to the sign that says "Exit". Both get you out, but you need to know which building you are in.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Two real questions from every mobile team. First: what happens when the user presses Home in the middle of an order, and then comes back? Second: the user opens a drink and wants to go back. On Android they press the Back button. On an iPhone there is no Back button at all. How do you write one test for both?

**SAY:** Think of leaving two different buildings. In the first, every corridor has an exit door. You just use the nearest one. That is Android, with Back always at hand. In the second building there are no side doors. You walk back to the sign that says "Exit". That is the iPhone, where the app draws its own back button. Both get you out. You only need to know which building you are in.

## Chunk 1: start on the menu
```ts
  await device.openUrl('brewstop://login?as=demo');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
```
**SAY:** The deep link signs in the demo user and opens the menu. We tap Open if the iPhone asks, and then we expect the menu title, so we know our app is in front.

**WHY:** On an iPhone, iOS may ask "Open in Brew Stop?" before showing our app, and nothing works until we tap Open. Android does not ask, so `isVisible` answers false after two seconds. The last line matters for this test: before we press Home, we must be sure our app was really on screen.

## Chunk 2: press Home
```ts
  await screen.pressButton('HOME');
  await expect
    .poll(async () => (await device.getForegroundApp()).bundleId)
    .not.toBe(app.bundleId);
```
**SAY:** `pressButton` with `HOME` presses the Home button, or does the Home swipe on phones without one. Then we ask the device which app is in front, again and again, until it is not ours.

**WHY:** There is nothing inside our app to check, because our app is gone from the screen. So we ask the phone. `getForegroundApp` tells us which app is showing, and we compare its bundle ID, the app's unique name, with ours. The `app` fixture gives us our own bundle ID, so we never type it by hand. We use `expect.poll` because going home takes a moment.

**METHOD:** `screen.pressButton` presses a hardware button: `HOME`, `BACK`, `VOLUME_UP`, `VOLUME_DOWN` and more. It does not wait for anything, and not every button exists on every phone. `HOME` works on both.

## Chunk 3: come back
```ts
  await device.launchApp(app.bundleId);
  await expect
    .poll(async () => (await device.getForegroundApp()).bundleId)
    .toBe(app.bundleId);
```
**SAY:** `launchApp` brings Brew Stop back to the front. Then we check that our app is in front again.

**WHY:** This is the user returning to the app. In a real suite you would go on to check that their cart or their half-typed order survived the trip. `launchApp` already waits for the app to come to the front, but the assertion says it in the test, where the next reader can see it.

## Chunk 4: Back is Android only
```text
await screen.goBack();   // Android: the Back button. iPhone: there is no Back button
```
**SAY:** `screen.goBack` presses Android's Back button. On Android it closes the drink page. On an iPhone it cannot work, because iPhones have no Back button.

**WHY:** It is tempting to write `goBack` and move on, because it reads so nicely. But then half your test runs fail. On an iPhone, the user goes back with the app's own button, so that is what our test must tap there. This line is only on screen as a warning.

## Chunk 5: one helper, two buildings
```ts
  const goBack = async () => {
    if (platform === 'android') await screen.goBack();
    else await screen.getByTestId('item-back').tap();
  };
```
**SAY:** In our second test we ask for one more fixture, `platform`. It says "ios" or "android". Then we write a small helper called `goBack`. On Android it presses the Back button. On the iPhone it taps the app's "Back to menu" button, test ID `item-back`.

**WHY:** This is knowing which building you are in. The test below calls `goBack()` and does not care about the platform. All the difference lives in these four lines. Notice we do not just tap `item-back` on both phones. Android users press the real Back button, and the app handles it separately, so on Android that is the path worth testing.

**METHOD:** `platform` is a fixture, like `screen`. It comes from the project in your config, so the same test knows which phone it is running on.

## Chunk 6: open a drink and go back
```ts
  await device.openUrl('brewstop://item/5');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Latte');
```
**SAY:** This deep link opens the Latte page directly. Again we tap Open if the iPhone asks, and we expect the title to say "Latte".

**WHY:** We need to be on a page that has somewhere to go back to, and a deep link gets us there in one step. The iPhone may show its "Open in Brew Stop?" prompt, so we answer it. The assertion proves we are on the right page before we try to leave it.

## Chunk 7: the same line on both phones
```ts
  await goBack();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(screen.getByTestId('item-screen')).toBeHidden();
```
**SAY:** We call our helper. Then we expect the menu title to be visible, and the drink page to be gone.

**WHY:** Two checks, because each catches a different bug. The menu could show behind a page that failed to close, or the page could close and leave a blank screen. And on Android, if the app forgot to handle the Back button, the whole app would close instead, and the menu title would never appear.

## Run
**SAY:** Run both tests on both phones. In the first, both phones go to the home screen and come straight back to Brew Stop. In the second, watch the difference. On the iPhone the test taps "Back to menu" at the top. On Android nothing on the screen is tapped: the system Back does it. Same test, two buildings, four green results.

## Remember
- `pressButton('HOME')` works on both phones. Check the result with `getForegroundApp`.
- `goBack()` is Android only. iPhones have no Back button.
- Put platform differences in one small helper, and keep the test itself the same for both.

## Exercise
Open the Help page with `brewstop://help`. It has a "Back to settings" button with test ID `help-back`, and Android's Back button closes it too. Write a `goBackFromHelp` helper like ours and check that `settings-title` is visible afterwards.
