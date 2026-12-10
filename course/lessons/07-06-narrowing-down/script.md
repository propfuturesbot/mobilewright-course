# 7.6 Narrowing down: filter, first, nth, chaining

- **Section:** 7 Locators
- **Type:** demo
- **Length:** 7 min
- **Goal:** Pick exactly one element out of many with chaining, `filter`, `first` and `nth`, and know which of them is safe to rely on.
- **Analogy:** Finding one friend in a stadium: first the right stand, then "the one in the red hat", and only as a last resort "the third seat from the aisle".
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** The Brew Stop menu has forty rows. Every row is a button. If you write "tap the button", which one do you get? Mobilewright will not stop and ask. It taps the first button it finds, maybe the All filter, maybe Espresso, and your test carries on as if nothing is wrong. Today you learn to point at exactly one element when many look alike.

**SAY:** Picture finding a friend in a football stadium. You don't shout "a person!". First you go to the right stand. That is chaining: look inside one area. Then you look for the person in the red hat. That is filtering: keep only the ones that match. And if you are really stuck, you count seats: "third from the aisle". That is `nth`. It works, until someone changes seats.

## Chunk 1: sign in
```ts
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
```
**SAY:** We sign in by test ID, exactly like before. Nothing new here, so let's move on to the menu.

**WHY:** We keep the setup steps boring and stable on purpose. When this test fails, we want it to fail because of the new lines we are learning, not because sign-in found the wrong field.

## Chunk 2: the problem
```text
screen.getByRole('button')   // matches the four filters and every menu row
```
**SAY:** Here is the problem in one line. `getByRole('button')` on its own matches the four filter buttons and every menu row on the screen.

**WHY:** When a locator matches many elements, an action uses the first one on the screen. No error, no warning. That is the most dangerous kind of bug in a test: the test taps the wrong thing and still passes. This line is only on screen as a warning. It is not in our test file.

## Chunk 3: chaining, look inside one area
```ts
  const rows = screen.getByTestId('menu-list').getByRole('button');
```
**SAY:** We start from the menu list, found by its test ID, and then ask for buttons inside it. We store that in a variable called `rows`. Now the filter buttons are out, because they are not inside the list.

**WHY:** Chaining is going to the right stand of the stadium. The outer locator draws a fence, and the inner one only looks inside it. It is the cleanest way to narrow down, because it follows the real shape of the screen. And storing it costs nothing. Remember, a locator is only a description until we use it.

**METHOD:** Every locator has the same `getBy` methods as `screen`. Calling one on a locator searches only inside the elements it matched. You can chain as many levels as you need.

## Chunk 4: filter, keep the one with this text
```ts
  await rows.filter({ hasText: 'Cappuccino' }).tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Cappuccino');
  await screen.getByTestId('item-back').tap();
```
**SAY:** Out of all the rows, we keep only the one that has the text "Cappuccino", and tap it. We check the drink screen says Cappuccino. Then we tap Back to menu.

**WHY:** This is "the one in the red hat". We describe the row by what is in it, so if the menu is reordered, we still get Cappuccino. And `hasText` works on both phones here. On iPhone the row's label contains "Cappuccino". On Android the row's label and the text inside it both do. Both count.

**METHOD:** `filter` keeps only the elements that pass a test. `hasText` keeps those that contain the text, anywhere inside them, ignoring capital letters. `hasNotText` does the opposite. `has` keeps elements that contain another locator, and `hasNot` keeps those that don't.

## Chunk 5: nth, counting seats
```ts
  await rows.nth(1).tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Americano');
  await screen.getByTestId('item-back').tap();
```
**SAY:** Back on the menu, we tap row number one. And we get Americano. Not Espresso, which is the very first row. That's because `nth` counts from zero. Zero is Espresso. One is Americano.

**WHY:** Look at what happened between the two taps. We left the menu, and coming back it loaded again from scratch. Our `rows` locator still works, because it reads the screen fresh every time. But `nth` is the seat number. If the developers add a new drink at the top tomorrow, row one is something else, and this test checks the wrong drink. Use `nth` only when the position is what you are testing, like "the newest message is at the top".

**METHOD:** `nth` picks one element by its position, counting from zero. `first` is the same as `nth(0)`. `last` picks the final match. A negative number counts from the end.

## Chunk 6: filter, then first
```ts
  await rows.filter({ hasText: 'Latte' }).first().tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Latte');
```
**SAY:** Now we filter for rows with "Latte". That can still match several rows, like Latte, Iced Latte and Vanilla Latte. So we add `first` to take the first of them, and we get plain Latte.

**WHY:** Saying `first` out loud is better than letting a loose locator silently take the first match. When someone reads this line, they can see we knew there were several and chose one on purpose. But notice it still depends on order. If you need a specific drink, filter by something that only that drink has, or use its test ID.

## Chunk 7: when you have a test ID, use it
```text
screen.getByTestId('menu-item-5')   // Latte, whatever the order of the menu
```
**SAY:** Brew Stop gives every row its own test ID. `menu-item-5` is always Latte.

**WHY:** Everything in this lecture is for screens where that is not true: a cart with lines added at runtime, a list from a server, an app you can't change. When a test ID exists, it beats any amount of filtering and counting. This line is not in our test file.

## Run
**SAY:** Run it on both phones. Watch each phone open Cappuccino, go back, open Americano, go back, and open Latte. Notice the short loading moment every time the menu comes back. We wrote no waits for it, because every tap waits for its row to appear.

## Remember
- If a locator matches several elements, actions quietly use the first. Narrow it down.
- Chain to look inside one area: `getByTestId('menu-list').getByRole('button')`.
- `filter({ hasText })` picks by content and survives reordering.
- `nth` and `first` pick by position, which breaks when the order changes. Use them on purpose.

## Exercise
Sign in, then use `rows.filter({ hasText: 'Mocha' })`. Two rows match: Mocha and Hazelnut Mocha. Add `hasNotText: 'Hazelnut'` to the same filter so only plain Mocha is left, tap it, and check `item-name` says "Mocha".
