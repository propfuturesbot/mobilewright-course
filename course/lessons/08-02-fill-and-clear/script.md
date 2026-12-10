# 8.2 Fill, clear and masked text

- **Section:** 8 Actions and gestures
- **Type:** demo
- **Length:** 6 min
- **Goal:** Type into a field with `fill`, empty it with `clear`, and keep passwords out of the test report with `mask: true`.
- **Analogy:** `fill` is a whiteboard you wipe before you write. `clear` is the wipe on its own.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Picture a form that remembers the last email you typed. Your test types the demo email into it. The field now says the old email and the new one, glued together, and sign-in fails. Or the reverse: your test passes, and the password is printed in plain text in a report the whole company can open. Both happen with typing. Both are easy to avoid.

**SAY:** Think of a whiteboard. Before you write a new message, you wipe the board, so nobody reads half of the old one. `fill` always wipes first, then writes. `clear` is just the wipe.

## Chunk 1: open the sign-in form
```ts
  await device.openUrl('brewstop://login');
  const open = screen.getByRole('button', { name: 'Open' }).first();
  if (await open.isVisible({ timeout: 2_000 })) await open.tap();
```
**SAY:** This deep link opens Brew Stop on the sign-in form, signed out. The two lines after it tap Open if the iPhone asks us to confirm.

**WHY:** We want the form, every time, no matter what an earlier test did. The link signs out first, so the test never starts on the menu by accident. On an iPhone, iOS may ask "Open in Brew Stop?", and the app stays hidden until someone taps Open. Android does not ask, so there the check just answers false after two seconds.

## Chunk 2: name the three fields
```ts
  const email = screen.getByTestId('login-email');
  const password = screen.getByTestId('login-password');
  const signIn = screen.getByTestId('login-submit');
```
**SAY:** Three locators, each kept in a well-named variable: the email field, the password field, and the Sign in button.

**WHY:** We use each of these several times. A variable with a plain name makes every later line read like a sentence, like "email dot fill". Creating a locator does not touch the phone. It is only a description, so it costs nothing to make them up front.

## Chunk 3: fill replaces, it does not add
```ts
  await email.fill('someone@example.com');
  await email.fill('demo@brewstop.app');
  await expect(email).toHaveValue('demo@brewstop.app');
```
**SAY:** We fill the email field twice. First with someone else's address, then with the demo address. Then we expect the field's value to be only the demo address.

**WHY:** This is the whiteboard. The second `fill` did not add to the first, it replaced it. So it does not matter what was in the field before: left over from a previous test, saved by the app, or typed by autocomplete. You always end with exactly your text. We check it with `toHaveValue`, because a text field's value is the text the user typed.

**METHOD:** `fill` taps the field to focus it, clears it, and types the new text. `toHaveValue` reads the field's current value and keeps retrying, like every `expect`, until it matches or time runs out.

## Chunk 4: mask the password
```ts
  await password.fill('coffee123', { mask: true });
  await expect(signIn).toBeEnabled();
```
**SAY:** We fill the password with `mask: true`. Then we expect the Sign in button to be enabled, because the app switches it on once both fields have text.

**WHY:** Every action is written into the test report as a step, with the text you typed. With `mask: true`, the report shows three stars instead. The phone still gets the real password, only the report is hidden. Use it for every password, token and card number, even test ones, because reports get shared, attached to tickets and kept for months. And we do not read the password back to check it. Password fields show dots, so the button being enabled is our proof that the app received it.

**METHOD:** `mask` is an option of `fill`. It changes what is recorded, not what is typed.

## Chunk 5: clear empties the field
```ts
  await email.clear();
  await expect(email).toBeEmpty();
  await expect(signIn).toBeDisabled();
```
**SAY:** Now the wipe on its own. `clear` empties the email field. We expect the field to be empty, and the Sign in button to switch off again.

**WHY:** This is how you test "what happens when a user deletes their input". Here, the app must not let you sign in without an email. Checking the button proves the app noticed the field was emptied, not just that the text went away. And `clear` checks its own work: if the field still has text after clearing, it fails right there, instead of a confusing failure later.

**METHOD:** `clear` is the same as `fill` with an empty string. `toBeEmpty` passes when the field's value is empty.

## Chunk 6: sign in for real
```ts
  await email.fill('demo@brewstop.app');
  await signIn.tap();
  await expect(screen.getByTestId('menu-title'))
    .toHaveText('Hi Demo, what would you like?');
```
**SAY:** We fill the email again, tap Sign in, and expect the greeting on the menu.

**WHY:** Every check so far was about the fields. This last line proves the whole form still works after all that typing and wiping: the app took the final email and the masked password and signed us in.

## Run
**SAY:** Run it on both phones. Watch the email field: one address appears, then it is replaced by the other, never both. Then the field empties and the button greys out. Then sign-in. Now open the report. Find the password step. It shows three stars, not the password.

## Remember
- `fill` wipes the field, then types. You always get exactly your text.
- `clear` empties a field and checks that it really is empty.
- Put `mask: true` on every secret, so it never lands in a report.

## Exercise
Open `brewstop://settings`. The Display name field (`settings-name`) starts with "Demo". Clear it and check that the Save name button (`settings-save`) is disabled. Then fill it with "Asha" and check that the button is enabled.
