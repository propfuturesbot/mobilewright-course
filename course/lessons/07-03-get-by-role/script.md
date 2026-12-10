# 7.3 getByRole with a name

- **Section:** 7 Locators
- **Type:** demo
- **Length:** 7 min
- **Goal:** Find buttons, text fields and switches by what they are and what they are called, and know exactly how the name is matched.
- **Analogy:** Finding an element by role is like asking a hotel for "the room called Garden Suite": first the kind of thing, then its name.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** You join a new team. The app you have to test was built two years ago, and nobody added test IDs. You can't wait a month for the developers. But a person using a screen reader can still use this app. Their phone reads out "Sign in, button". If a blind user can find that button, so can your test. Today we find elements the way a screen reader does.

**SAY:** Picture checking into a hotel and asking for your room. You don't say "the fourth door on the left". You say "the room called Garden Suite". That has two parts: what kind of thing it is, a room, and its name. `getByRole` works the same way. The role is the kind of thing: a button, a text field, a switch. The name is what it is called.

## Chunk 1: text fields by role and name
```ts
  await screen.getByRole('textfield', { name: 'Email' }).fill('demo@brewstop.app');
  await screen.getByRole('textfield', { name: 'Password' }).fill('coffee123', { mask: true });
```
**SAY:** We ask for the text field named "Email" and fill it. Then the text field named "Password". The role is `textfield`. The name is the field's accessibility label, the words a screen reader would say.

**WHY:** Why not just say "the field named Email" with no role? Because the role makes the description tighter. A caption, a field and a button could all carry similar words. Saying "text field" rules out everything that is not a text field. And notice the password field. On iPhone it is a secure text field, a different native type, but the `textfield` role covers both, so we don't care.

**METHOD:** `getByRole` takes a role and an optional `name`. Mobilewright looks at each element's native type, the name iOS or Android gives it, and maps it to a role. An Android EditText and an iPhone TextField both become `textfield`. That mapping is how one role works on two phones.

## Chunk 2: a button by its name
```ts
  await screen.getByRole('button', { name: 'Sign in' }).tap();
```
**SAY:** We ask for the button named "Sign in" and tap it.

**WHY:** This reads like a sentence a person would say: tap the Sign in button. That makes the test easy to read. The cost is the one from the last lecture. If the words change to "Log in", this line breaks. So use a role when there is no test ID, or when the words themselves are what you want to check.

**METHOD:** For a button, the name is its accessibility label. If it has no label, Mobilewright uses its own text, and then the text inside it. Brew Stop gives every button a label, so the name is simply the words on the button.

## Chunk 3: the name must match exactly
```text
getByRole('button', { name: 'sign in' })     // no match: wrong capital letters
getByRole('button', { name: 'Sign' })        // no match: only part of the name
getByRole('button', { name: 'Sign in' })     // match
```
**SAY:** Three tries at the same button. Lowercase "sign in" finds nothing. Just "Sign" finds nothing. Only the exact name, "Sign in", matches.

**WHY:** A plain string name must match the whole name, including capital letters. That is strict on purpose. A loose match could quietly find the wrong button, like "Sign in with Google" next to "Sign in". If you need a looser match, you say so with a pattern, which is the next chunk. These lines are only on screen for teaching. They are not in our test file.

## Chunk 4: filter buttons on the menu
```ts
  await screen.getByRole('button', { name: 'Show Tea' }).tap();
  await expect(screen.getByTestId('menu-count')).toHaveText('12 items');
```
**SAY:** On the menu there are four filter buttons. On screen they just say All, Coffee, Tea and Bakery. But their names, the words a screen reader says, are "Show All", "Show Coffee" and so on. We tap the button named "Show Tea", and check the count says twelve items.

**WHY:** This is the trap with roles. The name is not always the text you see. The developer gave these buttons a longer label so screen reader users know what the button does. If you write `name: 'Tea'`, nothing matches. When a name does not match, check the label. The Inspector, later in this section, shows it to you.

## Chunk 5: a pattern when the name is long
```ts
  await screen.getByRole('button', { name: /^Earl Grey,/ }).tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Earl Grey');
```
**SAY:** Every menu row is a button, and its name is the drink and the price, like "Earl Grey, $2.75". We don't want the price in our test. So instead of a string, we pass a pattern between slashes: a name that starts with "Earl Grey" and a comma.

**WHY:** If we wrote the full name with the price, the test would break every time the price changes, and that is not what this test is about. The pattern says exactly what we care about. The little hat at the start means "starts with", and the comma stops it matching a longer name like "Earl Grey Latte" if the menu ever adds one.

**METHOD:** `name` accepts a string or a regular expression. A string must match the whole name exactly. A regular expression only has to match somewhere in the name, so anchor it with a hat when you mean "starts with". Add `i` after the last slash to ignore capital letters.

## Chunk 6: switches have a role too
```ts
  const rememberMe = screen.getByRole('switch', { name: 'Remember me' });
  await expect(rememberMe).not.toBeChecked();
```
**SAY:** A second test, back on the sign-in screen. We store the switch named "Remember me" in a variable. Then we expect it not to be checked. It starts off.

**WHY:** We store the locator once because we use it three times. Remember, storing it does nothing on the phone. Each use looks it up fresh. And `not` in front of the assertion turns it around: it passes when the switch is off.

## Chunk 7: turn it on and check
```ts
  await rememberMe.check();
  await expect(rememberMe).toBeChecked();
```
**SAY:** We call `check`, and then expect the switch to be checked.

**WHY:** We use `check` instead of `tap`. A tap flips the switch, so if it was already on, a tap turns it off. `check` means "make sure it is on". If it is already on, it does nothing. That makes the test safe to run whatever state the app starts in.

**METHOD:** `check` and `uncheck` work on switches, checkboxes and radio buttons. They tap only when needed. Pair them with `toBeChecked` to prove it worked.

## Run
**SAY:** Run both tests on both phones. Watch the iPhone and the Android phone fill the fields, tap Show Tea, and open Earl Grey. Then the second test flips Remember me on. Same roles, same names, two very different native screens underneath.

**SAY:** A word about headers. Brew Stop marks its titles as headers, and there is a `header` role. But how each phone reports a title can differ, so before you rely on a header role, check it in the Inspector on both phones.

## Remember
- `getByRole` finds by what an element is, then by its name.
- The name is usually the accessibility label, which is not always the text you see.
- A string name must match exactly. Use a pattern like `/^Earl Grey,/` for part of a name.
- Use `check` on switches, not `tap`, so the test doesn't depend on the starting state.

## Exercise
Sign in by role, then open the Bakery filter by its role and name, and open "Banana Bread" with a pattern that ignores the price. Check that `item-name` says "Banana Bread".
