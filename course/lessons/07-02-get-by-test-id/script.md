# 7.2 getByTestId

- **Section:** 7 Locators
- **Type:** demo
- **Length:** 5 min
- **Goal:** Find elements by test ID, know what that ID is on Android and on iPhone, and order a drink using nothing else.
- **Analogy:** A test ID is a passport number: it belongs to one element, and it stays the same when the element changes its clothes.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Your tests were green on Friday. On Monday the designer changed the button text from "Sign in" to "Log in", and twelve tests went red. Nothing was broken. The app worked fine. The tests were just looking for words that are no longer there. Today we use the one kind of locator that a designer cannot break by accident.

**SAY:** Think of a passport. You can change your haircut, your clothes, even your nickname. Your passport number stays the same, and nobody else has it. A test ID is a passport number for an element. The button can change its words, its colour or its place on the screen, and the ID stays the same.

## Chunk 1: sign in by test ID
```ts
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
```
**SAY:** You know these three lines from your first test. We find the email field, the password field and the Sign in button, each one by its test ID.

**WHY:** Look at what is not in these lines. There is no "Sign in" text and no "Email" label. If the button is renamed to "Log in", or the app is translated into Spanish, these lines do not change. That is the whole point of a test ID: it is written for tests, so nothing else has a reason to change it.

**METHOD:** `getByTestId` finds the element whose test ID is exactly this string. Capital letters matter, and the whole ID must match. On Android it reads the element's resource-id. On iPhone it reads the accessibility identifier. In a React Native app like Brew Stop, the developer sets one `testID` prop, and it shows up in the right place on each phone. That is why one call works on both.

## Chunk 2: pick the Tea filter and one drink
```ts
  await screen.getByTestId('menu-filter-tea').tap();
  await screen.getByTestId('menu-item-101').tap();
  await expect(screen.getByTestId('item-name')).toHaveText('Masala Chai');
```
**SAY:** On the menu we tap the Tea filter by its test ID. Then we tap the row with test ID `menu-item-101`. That is Masala Chai. Then we check the drink screen shows the name "Masala Chai".

**WHY:** Brew Stop's developers built the row IDs from the drink's number in their data, so every one of the forty rows has its own ID. We don't have to count rows, or search for the drink's name, which might be shortened on a small screen. And notice we tapped Tea while the menu was still loading. We didn't wait for anything. The tap on the row waits for the row to appear.

## Chunk 3: the same ID, whatever it says
```ts
  await screen.getByTestId('item-size-large').tap();
  await expect(screen.getByTestId('item-price')).toHaveText('$3.50');
```
**SAY:** We choose the Large size by its test ID, and check that the price changes to three dollars fifty.

**WHY:** Look at the price. Its words change all the time: two fifty for Small, three fifty for Large. If we searched for the price by its text, we would need to know the answer before we could find the question. With a test ID we find the price box first, and then check what it says. Find by something stable. Check the thing that changes.

## Chunk 4: the wrong way, for comparison
```text
await screen.getByText('Add to cart').tap();   // breaks when the words change
await screen.getByTestId('item-add').tap();    // keeps working
```
**SAY:** Here are two ways to tap the same button. The first finds it by its words, "Add to cart". The second finds it by its test ID.

**WHY:** The first one works today. Then marketing asks for "Add to order", or the app ships in German, and it fails. The second keeps working through both changes. Text has its place, and we will meet it soon, but it is a nickname, not a passport. This chunk is only on screen for comparison. It is not in our test file.

## Chunk 5: add to the cart and check the message
```ts
  await screen.getByTestId('item-add').tap();
  await expect(screen.getByTestId('item-added')).toHaveText('Added Large Masala Chai to your cart');
```
**SAY:** We tap Add to cart by its test ID, and expect the confirmation message to say "Added Large Masala Chai to your cart".

**WHY:** Again, the ID finds the message, and `toHaveText` checks the words. That split is a habit worth keeping. If this ever fails, the report tells you exactly which words were wrong, instead of just "element not found", which could mean ten different things.

## Run
**SAY:** Run it with `npx mobilewright test`. On the left the iPhone, on the right the Android phone. Watch both phones pick Tea, open Masala Chai, switch to Large, and add it. Under the hood the iPhone matched accessibility identifiers and the Android phone matched resource-ids. Our test never had to know. Two green results.

## Remember
- A test ID is made for tests, so redesigns and translations don't break it.
- On Android `getByTestId` reads the resource-id. On iPhone it reads the accessibility identifier.
- Find by something stable, then check the thing that changes.
- If an element has no test ID, ask the developers to add one.

## Exercise
Extend the test: after adding the chai, choose the Medium size by its test ID, check the price says "$3.00", and tap Add to cart again. Then check that `item-added` says "Added Medium Masala Chai to your cart".
