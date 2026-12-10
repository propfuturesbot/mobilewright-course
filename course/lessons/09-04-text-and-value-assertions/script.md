# 9.4 Text and value assertions

- **Section:** 9 Assertions and auto-waiting
- **Type:** demo
- **Length:** 6 min
- **Goal:** Check the words on the screen exactly, in part, by pattern, or ignoring capitals, and check what is typed in a field.
- **Analogy:** A barista calling out names: sometimes you need the full name, sometimes "Sam" is enough, and nobody cares whether it was written in capitals.
- **Mobilewright:** 1.0.1
- **Device-verified:** no
- **Break:** `toHaveText('6 items')` → `toHaveText('5 items')`

## Hook
**SAY:** The designer changes "Nothing matches your search" to "Nothing Matches Your Search", with capitals. Twelve tests go red. Nothing is broken. The app works exactly as before. The tests were simply more fussy than any user. On the other side, a test that only checks "some text is there" lets a wrong price slip through. Text checks need to be as strict as the user, and no stricter.

**SAY:** Picture a barista calling out orders. For a coffee order, the full name has to match: "Sam Lee" is not "Sam Lim". When the cafe is quiet, "Sam" is enough. And nobody cares whether the name on the cup was written in capitals. We have one assertion for each of those: the whole text, part of the text, and the same two with capitals ignored.

## Chunk 1: a pattern instead of a fixed number
```ts
  const count = screen.getByTestId('menu-count');
  await expect(count).toHaveText(/^\d+ items$/);
```
**SAY:** We are signed in, with the same three lines as before. We store the count line in `count`. Then we expect it to have text that matches a pattern: a number, a space, and the word "items". The slashes mean this is a regular expression, a pattern, not fixed text.

**WHY:** Sometimes the exact value is not the point. Here we only want to know the menu has finished loading, and the menu will not always have forty items. A pattern says "any number of items", so the test survives when the cafe adds a new muffin. It still waits: while the line says "Loading menu", the pattern does not match, and the assertion keeps looking.

**METHOD:** `toHaveText` takes either a string or a regular expression. With a string, the whole text must match. With a pattern, the pattern must match. The little hat at the start and the dollar at the end mean "from the very start to the very end", so "Loading 12 items later" would not sneak through.

## Chunk 2: part of the text
```ts
  await expect(screen.getByTestId('menu-title'))
    .toContainText('Demo');
```
**SAY:** The title says "Hi Demo, what would you like?". We only check that it contains the word "Demo".

**WHY:** This test is about the menu count and the search, not the greeting. So we check only the part we care about: that the right user signed in. If the writers change the greeting to "Welcome back, Demo", this still passes, and it should. Use `toHaveText` when every word matters, like a price or an error message. Use `toContainText` when only one part does.

**METHOD:** `toContainText` passes when the expected text appears anywhere inside the element's text. Both text assertions also trim spaces at the ends and squash double spaces, so small layout differences between iPhone and Android do not matter.

## Chunk 3: what is typed in a field
```ts
  const search = screen.getByTestId('menu-search');
  await search.fill('latte');
  await expect(search).toHaveValue('latte');
  await expect(count).toHaveText('6 items');
```
**SAY:** We fill the search field with "latte". Then two checks. The field's value is "latte", and the count line now says exactly "6 items".

**WHY:** A text field is different from a label. Its contents are its value, so we use `toHaveValue`. That catches fields that change what you type, like one that adds capitals or cuts the text short. Then the count. Here we do want the exact number, because six lattes is the result we are testing. A pattern would let a broken search that shows all forty items pass.

**METHOD:** `toHaveValue` checks what is inside a text field. It also accepts a pattern. Like every assertion on the screen, it keeps checking until it matches or five seconds pass.

## Chunk 4: ignoring capitals
```ts
  await search.fill('pizza');
  await expect(screen.getByTestId('menu-empty'))
    .toContainText('nothing matches', { ignoreCase: true });
```
**SAY:** Brew Stop does not sell pizza, so the list is empty and the app shows "Nothing matches your search". We check that it contains "nothing matches", with the option `ignoreCase` set to true.

**WHY:** This is the designer from the start of the lecture. The meaning of this message is "nothing matched". Whether the N is a capital is a design choice, not a bug. `ignoreCase` makes the test care about the words and not the capitals. Do not use it for everything, though. For a name or a code that must be exact, capitals are part of the answer.

**METHOD:** `ignoreCase: true` works with `toHaveText` and `toContainText`, with strings and with patterns.

## Run
**SAY:** Run it on both phones. Watch the count line: it says "Loading menu" for a moment, then a number. Then the search fills, and the list drops to six lattes. Then pizza, and the empty message. Both green.

**SAY:** Now break it. I change "6 items" to "5 items". Red. The report says expected "5 items", received "6 items". Notice how much that tells you. You do not need to open the app to know the search found one more latte than you expected.

## Remember
- `toHaveText` checks the whole text. `toContainText` checks part of it.
- Pass a pattern, like `/^\d+ items$/`, when the exact value is not the point.
- `toHaveValue` checks what is typed in a text field.
- `ignoreCase: true` when capitals are a design choice, not a requirement.

## Exercise
Search for "croissant". Check that the count says exactly "2 items". Then open Settings and check that the line with test ID `settings-email` contains "demo@brewstop.app".
