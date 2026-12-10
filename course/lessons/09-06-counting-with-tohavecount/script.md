# 9.6 Counting: `toHaveCount`

- **Section:** 9 Assertions and auto-waiting
- **Type:** demo
- **Length:** 4 min
- **Goal:** Check how many elements match a locator, and wait for that number to settle.
- **Analogy:** Counting the cups on a tray at the counter: you wait until the barista stops putting cups down before you count.
- **Mobilewright:** 1.0.1
- **Device-verified:** no
- **Break:** `toHaveCount(2)` → `toHaveCount(3)`

## Hook
**SAY:** Here is a search bug that real apps ship. You search for "mocha" and you get the two mochas, plus every other drink underneath them. The label at the top said "2 items". The list showed twelve. A test that only read the label was happy. The user was not.

**SAY:** Think about a tray at the coffee counter. You ordered two drinks. If you count the cups while the barista is still putting them down, you might count one, or none. You wait until the tray is finished, then you count. `toHaveCount` does that. It counts, and if the number is wrong, it waits a moment and counts again.

## Chunk 1: one locator for every row
```ts
  const rows = screen.getByTestId('menu-list').getByRole('button');
  const search = screen.getByTestId('menu-search');
```
**SAY:** We are signed in. The first line describes every row in the menu: find the list by its test ID, then every button inside it. Each menu row is a button, because you can tap it. The second line stores the search field.

**WHY:** Each row has its own test ID, like `menu-item-5`, so no single ID matches all of them. Chaining is the way out: start from the list, then ask for buttons inside it. Starting from the list matters. The filter chips above it, All, Coffee, Tea and Bakery, are buttons too, and without the list in front we would count them as well.

## Chunk 2: two mochas
```ts
  await search.fill('mocha');
  await expect(rows).toHaveCount(2);
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('2 items');
```
**SAY:** We search for "mocha". Brew Stop has two: Mocha and Hazelnut Mocha. We expect exactly two rows, and we expect the label to say "2 items".

**WHY:** This is the bug from the start. The label and the list are two different things on the screen, and they can disagree. Checking both is cheap, and it catches a search that updates one and forgets the other. And there is no wait after the fill. The list redraws a moment later, and `toHaveCount` keeps counting until it sees two.

**METHOD:** `toHaveCount` counts the elements that match the locator, and keeps counting for up to five seconds until the number is right. It counts what the phone has drawn. That is why we search for something small. For a long list, some rows are below the bottom of the screen and may not be counted, so for "how many in total", check the label instead.

## Chunk 3: exactly one
```ts
  await search.fill('espresso');
  await expect(rows).toHaveCount(1);
```
**SAY:** Now "espresso". There is one Espresso on the menu, so we expect one row.

**WHY:** `fill` replaced the old search text, it did not add to it, so the field says "espresso" and not "mochaespresso". Counting one is a good check for searches that are supposed to find one exact thing. Two rows here would mean a duplicate in the data, and that is a bug a user would notice straight away.

## Chunk 4: zero, with a partner
```ts
  await search.fill('pizza');
  await expect(screen.getByTestId('menu-empty')).toBeVisible();
  await expect(rows).toHaveCount(0);
```
**SAY:** Last, "pizza". Nothing matches. We expect the "Nothing matches your search" message to be visible, and then zero rows.

**WHY:** Zero is the count version of "hidden" from the last lecture. A count of zero is also what you get when the locator itself is wrong. So we pair it with something positive: the empty message is on the screen. That proves we are on the menu and the search ran, and only then does zero mean "no results".

## Run
**SAY:** Run it on both phones. Watch the list shrink. Two mochas, then one espresso, then the empty message. On both phones, the counts are the same, because a button row is a button on iPhone and on Android.

**SAY:** Now break it. I change two to three. Red. The report says expected count to be three, but got two. It counted for five seconds, never saw three, and told us the real number.

## Remember
- `toHaveCount` counts the matches and waits for the number to be right.
- Start from the list, then chain to the rows, so you count only rows.
- It counts what the phone has drawn. For a long list, check the total label.
- A count of zero needs a partner that proves you are on the right screen.

## Exercise
Tap the Bakery filter, `menu-filter-bakery`, and search for "cookie". Expect two rows and the label "2 items". Then search for "croissant" and expect two rows again.
