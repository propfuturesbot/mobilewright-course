# 9.5 `not`, and the two assertions that pass when nothing is there

- **Section:** 9 Assertions and auto-waiting
- **Type:** demo
- **Length:** 4 min
- **Goal:** Use `not` to flip an assertion, and know that `toBeHidden` and `not.toBeVisible` also pass when the element does not exist at all.
- **Analogy:** "There is nobody in the room" is true when the room is empty. It is also true when you are standing in the wrong house.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Here is a test that has been green for a year. It checks that no error shows on the sign-in screen. One day someone notices the test ID has a typo in it. The test was looking for an element that never existed, and "it is not there" was always true. For a year, that line checked nothing.

**SAY:** Imagine I send you to check that nobody is in my living room. You come back and say "nobody there". Good news. But what if you went to the wrong house? "Nobody in the room" is still true. That is how "hidden" works in a test. It passes when the element is there but hidden, and it passes when the element is not there at all.

## Chunk 1: nothing there yet, and proof we are in the right house
```ts
  const error = screen.getByTestId('login-error');
  await expect(screen.getByTestId('login-title')).toBeVisible();
  await expect(error).toBeHidden();
```
**SAY:** We store the error message's locator. First we check that the sign-in title is visible. Then we check that the error is hidden. Right now the app has not drawn any error at all, so this passes because the element does not exist.

**WHY:** The first check is the important trick. It proves we are on the right screen before we say "no error here". Without it, if the app had opened on some other screen, "no error" would pass there too. Pair every "nothing is there" check with a "something is there" check, so you know you are in the right house.

**METHOD:** `toBeHidden` passes when the element is not visible, or when no element matches at all. It is one of only two assertions that pass when nothing is there.

## Chunk 2: now it is there
```ts
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password')
    .fill('not-my-password', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(error).toHaveText('Wrong email or password');
```
**SAY:** We sign in with the wrong password. After the spinner, the app draws the error, and we expect it to say "Wrong email or password".

**WHY:** This step does a second job: it proves our locator is right. The same `error` locator that was hidden a moment ago now finds real text. If the test ID had a typo, this line would fail, and we would learn that the first check was looking in the wrong house. A "hidden" check is only trustworthy once you have seen the same locator find something.

## Chunk 3: flip it with `not`
```ts
  await screen.getByTestId('login-password')
    .fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(error).not.toBeVisible();
```
**SAY:** Now the right password, and Sign in again. We expect the menu title to be visible, and the error to be not visible. The word `not` flips the assertion.

**WHY:** Again, the positive check comes first. We prove the menu is on screen, then we say the error is gone. `not.toBeVisible` means the same as `toBeHidden`, and it also passes when the element does not exist, which is the case here because the whole sign-in screen has gone. Use whichever reads better in the sentence. And `not` still waits: it keeps checking until the error has gone.

**METHOD:** `not` goes between `expect(...)` and the matcher, and it works with every matcher.

## Chunk 4: the typo that always passes
```text
await expect(screen.getByTestId('login-eror')).toBeHidden();   // typo: always passes
await expect(screen.getByTestId('login-eror')).not.toHaveText('Wrong email or password');   // fails: not found
```
**SAY:** Two lines with the same typo, "eror" with one r. The first one passes, forever. The second one fails, and its error says the element was not found.

**WHY:** Only the two visibility checks, `toBeHidden` and `not.toBeVisible`, are happy with nothing. Every other assertion, including `not.toHaveText`, `toBeEnabled` and `not.toBeChecked`, needs the element to exist first. So a typo makes them fail loudly, which is what you want. This code is on screen only as a warning. It is not in our test file.

## Run
**SAY:** Run it on both phones. Watch the sign-in screen. No error at first. Then the wrong password, the spinner, and the red error line appears. Then the right password, and the menu. Both green.

**SAY:** If you want to see the trap for yourself, add a typo to the test ID on the first `toBeHidden` line only. It still passes. Then add the same typo to the line that checks the error text. Now it fails, and tells you it found nothing.

## Remember
- `not` flips any assertion, and it still waits.
- `toBeHidden` and `not.toBeVisible` pass when the element is missing. No other assertion does.
- Pair every "nothing is there" with a "something is there" first.
- Prove a locator can find something before you trust it to find nothing.

## Exercise
Sign in with `locked@brewstop.app` and the password `coffee123`. Check that `login-error` says "This account is locked" and that `menu-title` is hidden. Then ask yourself: what one line would prove that the hidden check is looking at the right screen?
