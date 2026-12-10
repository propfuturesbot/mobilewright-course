# 9.3 State assertions

- **Section:** 9 Assertions and auto-waiting
- **Type:** demo
- **Length:** 6 min
- **Goal:** Check whether an element is visible, hidden, enabled, disabled or switched on, with an assertion that waits.
- **Analogy:** The warning lights on a car dashboard: each one is simply on or off, and you glance at them before you drive.
- **Mobilewright:** 1.0.1
- **Device-verified:** no
- **Break:** `getByTestId('settings-order-updates'))` → `getByTestId('settings-marketing'))`

## Hook
**SAY:** A developer changes the sign-in form. Now the Sign in button is switched on even when the password field is empty. People tap it, nothing happens, and they think the app is frozen. Every test that signs in still passes, because those tests always fill both fields first. Nothing checked the button when the form was empty.

**SAY:** Think of the dashboard in a car. Before you drive, you glance at the lights. Handbrake on. Seat belt off. Each light is just on or off. You do not read a paragraph. State assertions are those lights. They ask one yes or no question about an element: can I see it, can I press it, is it switched on.

## Chunk 1: the button is there, but switched off
```ts
  const signIn = screen.getByTestId('login-submit');
  await expect(signIn).toBeVisible();
  await expect(signIn).toBeDisabled();
```
**SAY:** We store the Sign in button's locator in a constant called `signIn`, because we will use it five times. Then two assertions. The button is visible. And the button is disabled, because both fields are still empty.

**WHY:** We check visible first, on purpose. `toBeDisabled` alone would also fail if the button were missing, but the error would say "not found" and leave you guessing. Two small assertions give two clear errors. And storing the locator is safe: a locator is a description, not the element, so it is looked up fresh every time we use it.

**METHOD:** `toBeVisible` passes when the element is on the screen and can be seen. `toBeDisabled` passes when it is there but switched off. Both keep checking for up to five seconds, like every assertion on the screen.

## Chunk 2: one field is not enough
```ts
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await expect(signIn).toBeDisabled();
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await expect(signIn).toBeEnabled();
```
**SAY:** We fill the email and check the button is still disabled. Then we fill the password and check it is now enabled. That is the rule of the form, written as four lines: one field is not enough, two fields switch the button on.

**WHY:** The middle check is the one that catches the bug from the start of this lecture. Without it we only know the button ends up on, not that it waited for both fields. And notice `toBeEnabled` right after the fill. The app needs a moment to redraw the button. We do not wait for it ourselves, because the assertion keeps looking until the button turns on.

**METHOD:** `toBeEnabled` passes when the element exists and can be pressed. Like `toBeDisabled`, it needs the element to be there. If it is missing, both of them fail.

## Chunk 3: one screen appears, the other goes away
```ts
  await signIn.tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(screen.getByTestId('login-screen')).toBeHidden();
```
**SAY:** We tap Sign in. Then we expect the menu title to be visible, and the whole login screen to be hidden. One thing arrives, the other leaves.

**WHY:** Checking that the login screen has gone catches a different bug: an app that draws the menu on top of the login form, or leaves it underneath. Those bugs are real, and the user sees them as a flicker or a stuck screen. We check the menu first so that if sign-in fails, the error talks about the menu, which is the thing we care about most.

**METHOD:** `toBeHidden` passes when the element is not visible, and also when it is not there at all. Here the app removes the login screen completely, so that second case is the one that makes it pass. Lecture 9.5 is all about that difference.

## Chunk 4: a switch that starts on
```ts
  await screen.getByTestId('tab-settings').tap();
  await expect(screen.getByTestId('settings-order-updates'))
    .toBeChecked();
```
**SAY:** We open the Settings tab. The Order updates switch should be on by default, so we expect it to be checked.

**WHY:** Defaults matter. If a release turns order updates off by default, customers stop hearing when their coffee is ready, and nobody notices until the complaints arrive. This one line guards that. We use the test ID and not the label "Order updates", because on iPhone the label and the switch can be reported as separate elements, and the ID points at the switch itself.

**METHOD:** `toBeChecked` passes when a switch, a checkbox or a radio button is on. It works on iPhone and Android switches alike.

## Chunk 5: a switch the user turns on
```ts
  await screen.getByTestId('settings-marketing').tap();
  await expect(screen.getByTestId('settings-marketing'))
    .toBeChecked();
```
**SAY:** Marketing emails starts off. We tap the switch, the way a user would, and expect it to be checked.

**WHY:** We tap here instead of using `check`, which you met in the switches lecture. `check` would make sure the switch is on by itself, and then our assertion would have nothing left to prove. Tapping like a real finger and then asserting means the test proves the switch reacts to a tap. And again, no wait: switches animate, and the assertion waits for the animation to finish.

## Run
**SAY:** Run it on both phones. Watch the Sign in button. It stays pale while only the email is filled, and turns dark the moment the password goes in. Then the menu, then Settings, and the Marketing switch slides on. Two green results.

**SAY:** Now break it. In the Order updates check, I swap the test ID for the Marketing switch, as if we expected marketing emails to be on by default. Run again. Red, on that line, and the message says the element was expected to be checked, but it was not. The light came on, and it told us exactly which one. Everything before that line passed, and the report shows it.

## Remember
- `toBeVisible` and `toBeHidden`: can the user see it?
- `toBeEnabled` and `toBeDisabled`: can the user press it? These fail if the element is missing.
- `toBeChecked`: is the switch, checkbox or radio button on?
- Check the state in between, not only the end. That is where form bugs hide.

## Exercise
Open any menu item and check its size buttons. Small should be checked when the screen opens. Tap Large, then expect Large to be checked. Use the test IDs `item-size-small` and `item-size-large`.
