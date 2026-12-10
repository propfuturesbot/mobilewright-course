# 8.3 Switches: check, uncheck and setChecked

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 6 min
- **Goal:** Put a switch into a known state with `check`, `uncheck` and `setChecked`, and assert it with `toBeChecked`.
- **Analogy:** A light switch in a dark hallway. You do not say "flip it". You say "make sure the light is on".
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Here is a bug that lives in a lot of test suites. The test taps the Marketing emails switch to turn it on. It works for weeks. Then a designer changes the default to on. Now the same tap turns it off, and the test checks the wrong thing, or fails for a reason nobody understands. The problem is the word "tap". A tap flips. What we really meant was "on".

**SAY:** Think of a light switch in a dark hallway. If someone tells you "flip the switch", the result depends on how they left it. If they say "make sure the light is on", you look first, and only flip it if you need to. Mobilewright has both. Today we use the second kind.

## Chunk 1: open Settings
```ts
  await device.openUrl('brewstop://settings');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
```
**SAY:** This deep link signs in the demo user and opens the Settings tab. Then we tap Open if the iPhone asks.

**WHY:** Going straight to Settings keeps the test about switches, and keeps it fast. On an iPhone, iOS may ask "Open in Brew Stop?" before handing the link to our app, and nothing works until we tap Open. On Android there is no prompt, so `isVisible` answers false after two seconds and the test carries on.

## Chunk 2: check the starting state
```ts
  const orderUpdates = screen.getByTestId('settings-order-updates');
  const marketing = screen.getByTestId('settings-marketing');
  await expect(orderUpdates).toBeChecked();
  await expect(marketing).not.toBeChecked();
```
**SAY:** Two switches. Order updates, which starts on. Marketing emails, which starts off. We expect the first to be checked, and the second, with `not`, to be not checked.

**WHY:** Checking the starting state first is like looking at the light before you touch the switch. If the defaults ever change, this test tells you so in plain words, instead of failing three lines later. And a phone switch counts as "checked" when it is on, the same word Playwright uses for a checkbox on the web.

**METHOD:** `toBeChecked` works on switches, checkboxes and radio buttons. Put `not` in front to expect the opposite. Like every `expect`, it keeps retrying until it passes or time runs out.

## Chunk 3: make sure, do not flip
```ts
  await marketing.check();
  await orderUpdates.uncheck();
  await expect(marketing).toBeChecked();
  await expect(orderUpdates).not.toBeChecked();
```
**SAY:** `check` makes sure Marketing emails is on. `uncheck` makes sure Order updates is off. Then we assert both new states.

**WHY:** `check` looks before it taps. If the switch is already on, it does nothing. If it is off, it taps it, and then it checks that the switch really did turn on. If the tap landed but the app ignored it, `check` fails right here, with a clear message. A plain `tap` cannot do any of that, because it does not know what you wanted.

**METHOD:** `check` and `uncheck` wait for the switch to be ready, like `tap`. They only tap when the state is wrong, and they fail if the state still is not right afterwards.

## Chunk 4: check on a switch that is already on
```ts
  await marketing.check();
  await expect(marketing).toBeChecked();
```
**SAY:** We call `check` on Marketing emails again, while it is already on. It stays on.

**WHY:** This is the whole point. If we had written `tap` here, the switch would now be off. With `check`, calling it twice is harmless. That makes helper functions safe: a "turn on marketing" step can be used at the start of any test, without knowing what state the app is in.

## Chunk 5: setChecked when the state comes from data
```ts
  const remember = screen.getByTestId('login-remember');
  const wantRemember = true;
  await remember.setChecked(wantRemember);
  await expect(remember).toBeChecked();
```
**SAY:** This is our second test, on the sign-in form. It opens with the same deep link pattern, this time to `brewstop://login`. The Remember me switch is called `login-remember`. We keep the state we want in a variable, `wantRemember`, and pass it to `setChecked`.

**WHY:** Sometimes the wanted state is not fixed in the code. It comes from a list of test cases, or a user profile in your test data. `setChecked` takes true or false, so you do not need an "if true then check, else uncheck". It is `check` and `uncheck` in one method.

**METHOD:** `setChecked(true)` is the same as `check`. `setChecked(false)` is the same as `uncheck`.

## Chunk 6: turn it off again, and do not sign in
```ts
  await remember.setChecked(false);
  await expect(remember).not.toBeChecked();
```
**SAY:** We switch Remember me back off and check that it is off. And then the test ends. We never tap Sign in.

**WHY:** If we signed in with Remember me on, the app would save the user on the phone. The next test, maybe one that expects the sign-in form, would open the app and find itself already signed in. A test should not leave things behind that change another test. We proved the switch works. That was the job.

## Run
**SAY:** Run both tests on both phones. On the iPhone you see the round iOS switch slide across. On Android, the Material switch. They look different, but to Mobilewright both are a switch that is checked or not, so the same lines work on both. Four green results.

## Remember
- Do not tap a switch. Say the state you want: `check`, `uncheck` or `setChecked`.
- `check` on a switch that is already on does nothing. That makes it safe to repeat.
- Assert switches with `toBeChecked` and `not.toBeChecked`.

## Exercise
Write a test that opens Settings and calls `setChecked` on both switches, using two variables `wantOrderUpdates = false` and `wantMarketing = true`. Then assert both states. Run it twice in a row with `--repeat-each=2` and confirm it passes both times.
