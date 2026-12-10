# 7.4 getByText, getByLabel, getByPlaceholder

- **Section:** 7 Locators
- **Type:** demo
- **Length:** 6 min
- **Goal:** Find elements by the words a user sees or hears, choose between exact and partial matching, and know when each of the three is the right tool.
- **Analogy:** Finding by text is like finding a shop by its sign: quick and obvious, until the shop repaints the sign.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** A tester on your team says: "I don't care what the button is called inside the code. I care that the user sees the words 'Nothing matches your search' when they search for pizza." They are right. Some tests are about words. For those, you want locators that read words. Mobilewright has three of them, and each one reads a different kind of word.

**SAY:** Think about finding a shop on a busy street. You look for the sign. It is the quickest way, and anyone can do it. But shops repaint their signs, and two shops can have similar names. Text locators are shop signs. Great for checking what the user sees. Risky as the only way to find your way around.

## Chunk 1: getByText, exact by default
```ts
  await expect(screen.getByText('Sign in to Brew Stop')).toBeVisible();
```
**SAY:** On the sign-in screen, we expect the text "Sign in to Brew Stop" to be visible. That is the big title at the top.

**WHY:** Here the words are the point. If someone changes the title, we want to know, because the user sees it. By default `getByText` must match the whole text exactly, capital letters included. "Sign in to Brew" would not match. That strictness protects you from finding a different, longer text by accident.

**METHOD:** `getByText` finds an element by the text it shows. It takes a string, which must match exactly, or a regular expression. Use it for messages, titles and anything where checking the words is the purpose of the test.

## Chunk 2: part of a long text
```ts
  await expect(screen.getByText('demo account', { exact: false })).toBeVisible();
```
**SAY:** At the bottom of the sign-in screen there is a long hint: "Demo account", then an email and a password. We only care that the hint is there. So we pass `exact: false`, and give just two words, "demo account", in lowercase.

**WHY:** With `exact: false` the text only has to contain our words, and capital letters are ignored. That is handy for long text where the rest may change, like the demo password in this hint. But it is looser, so it can match more than one element. Keep the words specific enough that only one element on the screen contains them.

## Chunk 3: getByLabel for fields
```ts
  await screen.getByLabel('Email').fill('demo@brewstop.app');
  await screen.getByLabel('Password').fill('coffee123', { mask: true });
```
**SAY:** Now we find the two fields by their label, "Email" and "Password", and fill them.

**WHY:** A text field has no text of its own until you type. So `getByText` is the wrong tool for an empty field. The label is what a screen reader says when the user touches the field, and it stays the same whether the field is empty or full. Labels are also good for icon buttons, like a heart or a trash can, which have no words on screen at all.

**METHOD:** `getByLabel` finds an element by its accessibility label. On Android that is the content description. On iPhone it is the accessibility label. It is exact by default, and also accepts `exact: false` for a partial, case-insensitive match.

## Chunk 4: keep the test ID for the button
```ts
  await screen.getByTestId('login-submit').tap();
```
**SAY:** For the Sign in button we go back to the test ID.

**WHY:** We could have written `getByText('Sign in')`. But this button is not what this test is checking, it is just a step on the way. Steps should use the most stable locator we have, and that is the test ID. Save words for the things you are actually checking.

## Chunk 5: a pattern for text that changes
```ts
  await expect(screen.getByText(/^Hi Demo/)).toBeVisible();
```
**SAY:** After sign-in, the menu title says "Hi Demo, what would you like?". We check it with a pattern: text that starts with "Hi Demo".

**WHY:** The rest of the greeting may be reworded one day. The name is what proves we signed in as the right person. A regular expression lets us check just that part. Note that a pattern is case-sensitive unless you add `i` after the last slash.

## Chunk 6: getByPlaceholder for the search box
```ts
  await screen.getByPlaceholder('Search drinks and bakes').fill('pizza');
  await expect(screen.getByText('Nothing matches your search')).toBeVisible();
```
**SAY:** In a second test we sign in, and then find the search box by its placeholder, the grey hint "Search drinks and bakes". We type "pizza". Then we expect the text "Nothing matches your search".

**WHY:** The placeholder is the hint inside an empty field. It is the weakest of the three. It is often reworded, it is often translated, and some fields don't have one. Use it when a field has no label and no test ID. And look at the second line. That is `getByText` at its best: the exact words the user reads, checked exactly.

**METHOD:** `getByPlaceholder` finds a text field by its hint text. Like the others it is exact by default and takes `exact: false` for part of the hint.

## Chunk 7: a trap for later
```text
screen.getByText('Espresso')   // finds the row on Android, nothing on iPhone
```
**SAY:** One warning before we run. On the menu, the word "Espresso" is printed on the first row. On Android, `getByText('Espresso')` finds it. On iPhone, it finds nothing.

**WHY:** The two phones describe text differently. On iPhone, a row that is one big button is read out as one label, "Espresso, $3.00", and the words inside it are not listed on their own. The next lecture explains exactly what each locator reads on each phone, so this surprise never costs you an afternoon. This line is not in our test file.

## Run
**SAY:** Run both tests on both phones. In the first, watch the fields fill by label and the greeting appear. In the second, watch "pizza" being typed and the empty message show up on both phones. All green.

## Remember
- `getByText` reads the words shown. Use it when the words are what you are checking.
- `getByLabel` reads what a screen reader says. Use it for fields and icon buttons.
- `getByPlaceholder` reads the hint in an empty field. Use it only when nothing better exists.
- All three are exact by default. `exact: false` means "contains, ignoring capitals".

## Exercise
Write a test that types the wrong password and checks, with `getByText`, that "Wrong email or password" is visible. Then change it to check only the word "wrong" with `exact: false`, and run it on both phones.
