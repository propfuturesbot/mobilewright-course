# Scenarios: menu

Feature folder: `tests/menu/`. Format: see [docs/scenarios/README.md](../../../docs/scenarios/README.md).

Explored on the Android emulator (Pixel 8, API 36), signed in as the demo user, on 10 December 2026.

What the menu holds: 40 items. Coffee 16, Tea 12, Bakery 12. Prices used below: Espresso $3.00, Flat White $3.50, Cappuccino $3.75, Latte $4.00, Masala Chai $2.50, Scone $2.25. The list scrolls under a fixed header (greeting, search box, four category buttons, item count). The last item is Scone.

| ID | Title | Priority | Status |
| --- | --- | --- | --- |
| MENU-001 | The menu shows all 40 items | P1 | Automated |
| MENU-002 | Tapping an item opens its page | P1 | Automated |
| MENU-003 | Each row shows the name, price and category | P3 | Blocked |
| MENU-004 | The last item can be reached by scrolling | P2 | Automated |
| MENU-005 | "Back to menu" on an item returns to the menu | P2 | Not automated |
| MENU-006 | The Back button on an item returns to the menu | P2 | Not automated |
| MENU-007 | The Back button on the menu leaves the app | P3 | Not automated |
| MENU-008 | Search narrows the list | P2 | Automated |
| MENU-009 | Search ignores letter case | P3 | Not automated |
| MENU-010 | Search finds a word inside a name | P3 | Not automated |
| MENU-011 | Search ignores spaces around the text | P3 | Not automated |
| MENU-012 | A search of only spaces shows the whole menu | P3 | Not automated |
| MENU-013 | A search with no match says so | P2 | Automated |
| MENU-014 | An emoji search shows no match | P3 | Not automated |
| MENU-015 | A very long search shows no match | P3 | Not automated |
| MENU-016 | Search matches item names, not category names | P3 | Not automated |
| MENU-017 | One match is counted as "1 item" | P3 | Not automated |
| MENU-018 | Search and a category filter work together | P2 | Not automated |
| MENU-019 | A category filter and a search with nothing in common show the empty message | P3 | Not automated |
| MENU-020 | The search is kept when the app goes to the background | P3 | Not automated |
| MENU-021 | A category filter shows only that category | P2 | Automated |
| MENU-022 | Each category shows its own count | P3 | Not automated |
| MENU-023 | "All" brings back the whole menu | P2 | Not automated |
| MENU-024 | Tapping the selected filter again keeps it selected | P3 | Not automated |
| MENU-025 | Quick taps across filters end on the last one tapped | P3 | Not automated |
| MENU-026 | Search, filter and scroll position are kept after opening an item | P2 | Blocked |
| MENU-027 | The filter is kept after visiting another tab | P3 | Blocked |
| MENU-028 | A long press marks a favourite | P2 | Automated |
| MENU-029 | A second long press removes the favourite | P2 | Not automated |
| MENU-030 | A short press opens the item and does not mark it | P3 | Not automated |
| MENU-031 | Two quick long presses leave the item unmarked | P3 | Not automated |
| MENU-032 | A favourite stays marked through search, filters, item pages and tabs | P2 | Not automated |
| MENU-033 | Favourites are kept after the app is closed and reopened | P2 | Blocked |
| MENU-034 | Rotating the phone keeps the filter and favourites | P3 | Not automated |

---

## The list

### MENU-001 The menu shows all 40 items

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P1 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Wait for the list to load. |
| Expected | The greeting "Hi Demo, what would you like?" is shown. "All" is selected. The count shows "40 items". Espresso is the first row. |
| Automated by | `tests/menu/menu.spec.ts` › shows the whole menu |
| Status | Automated |

### MENU-002 Tapping an item opens its page

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P1 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Tap Latte. |
| Expected | The Latte page opens with Small selected and the price $4.00. |
| Automated by | `tests/cart/order.spec.ts` › a customer orders a drink from the menu |
| Status | Automated, as the first step of the order test. No menu test checks it alone. |

### MENU-003 Each row shows the name, price and category

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Look at the Espresso row. 2. Tap "Tea". 3. Look at the Masala Chai row. |
| Expected | Espresso shows "$3.00" and "Coffee". Masala Chai shows "$2.50" and "Tea". |
| Automated by | — |
| Status | Blocked: the name, price and category texts inside a row have no test IDs. The row's spoken label holds the name and price, but not the category. |

### MENU-004 The last item can be reached by scrolling

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Scroll to the end of the list. 2. Tap Scone. |
| Expected | Scone is the last row and shows whole above the tab bar. Its page shows "Scone" and $2.25. |
| Automated by | `tests/menu/menu.spec.ts` › the last item can be reached by scrolling |
| Status | Automated |

### MENU-005 "Back to menu" on an item returns to the menu

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the Cold Brew page (link `item/9`). |
| Steps | 1. Tap "Back to menu". |
| Expected | The menu is shown with "40 items". |
| Automated by | — |
| Status | Not automated |

### MENU-006 The Back button on an item returns to the menu

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Platform |
| Preconditions | Android. Signed in, on the menu. |
| Steps | 1. Open Masala Chai. 2. Press the phone's Back button. |
| Expected | The menu is shown. The app does not close. |
| Automated by | — |
| Status | Not automated. Android only; iPhones have no Back button (MENU-005 covers them). |

### MENU-007 The Back button on the menu leaves the app

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Platform |
| Preconditions | Android. Signed in with "Remember me" on, on the menu. |
| Steps | 1. Press the phone's Back button. 2. Open Brew Stop again. |
| Expected | Step 1 shows the phone's home screen. Step 2 shows the menu, still signed in. |
| Automated by | — |
| Status | Not automated. The test must sign out afterwards, or later tests on that phone start signed in. |

## Search

### MENU-008 Search narrows the list

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "latte" in the search box. |
| Expected | "6 items": Latte, Iced Latte, Vanilla Latte, Caramel Latte, Matcha Latte, Turmeric Latte. Espresso is not shown. |
| Automated by | `tests/menu/menu.spec.ts` › search narrows the list |
| Status | Automated |

### MENU-009 Search ignores letter case

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "LATTE". |
| Expected | The same 6 items as for "latte". |
| Automated by | — |
| Status | Not automated |

### MENU-010 Search finds a word inside a name

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "ccino". |
| Expected | Cappuccino is the only row. |
| Automated by | — |
| Status | Not automated. The count reads "1 items" today; see MENU-017. |

### MENU-011 Search ignores spaces around the text

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type three spaces, "latte", then two spaces. |
| Expected | The same 6 items as for "latte". |
| Automated by | — |
| Status | Not automated |

### MENU-012 A search of only spaces shows the whole menu

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type three spaces. |
| Expected | "40 items". No empty message. |
| Automated by | — |
| Status | Not automated |

### MENU-013 A search with no match says so

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Negative |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "pizza". |
| Expected | "0 items" and "Nothing matches your search". |
| Automated by | `tests/menu/menu.spec.ts` › a search with no match says so |
| Status | Automated |

### MENU-014 An emoji search shows no match

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "☕". |
| Expected | "0 items" and "Nothing matches your search". The app does not crash. |
| Automated by | — |
| Status | Not automated |

### MENU-015 A very long search shows no match

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "caramel" 20 times without spaces (140 characters). |
| Expected | All 140 characters are accepted. "0 items" and "Nothing matches your search". The header layout does not change. |
| Automated by | — |
| Status | Not automated |

### MENU-016 Search matches item names, not category names

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "tea". |
| Expected | "4 items": Green Tea, Peppermint Tea, Iced Lemon Tea, Jasmine Tea. Masala Chai is not shown, although its category is Tea. |
| Automated by | — |
| Status | Not automated. Confirm with the product owner that names only is intended before automating. |

### MENU-017 One match is counted as "1 item"

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "esp". |
| Expected | Espresso is the only row. The count shows "1 item". |
| Automated by | — |
| Status | Not automated. Fails today: the count shows "1 items". Reported as a probable bug. |

### MENU-018 Search and a category filter work together

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "latte". 2. Tap "Tea". |
| Expected | "2 items": Matcha Latte and Turmeric Latte. The search box still shows "latte". |
| Automated by | — |
| Status | Not automated |

### MENU-019 A category filter and a search with nothing in common show the empty message

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "latte". 2. Tap "Bakery". |
| Expected | "0 items" and "Nothing matches your search". |
| Automated by | — |
| Status | Not automated |

### MENU-020 The search is kept when the app goes to the background

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "caramel". 2. Go to the home screen. 3. Open Brew Stop again. |
| Expected | The search box still shows "caramel" and the list is still filtered. |
| Automated by | — |
| Status | Not automated |

## Category filters

### MENU-021 A category filter shows only that category

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Tap "Tea". |
| Expected | "Tea" is selected. "12 items". Masala Chai is the first row. Every row says "Tea". |
| Automated by | `tests/menu/menu.spec.ts` › a category filter shows only that category |
| Status | Automated (count and Masala Chai only) |

### MENU-022 Each category shows its own count

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Tap "Coffee". 2. Tap "Bakery". |
| Expected | Coffee: "16 items", first row Espresso. Bakery: "12 items", first row Butter Croissant, last row Scone. |
| Automated by | — |
| Status | Not automated. A good fit for one test that loops over `counts`. |

### MENU-023 "All" brings back the whole menu

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu, "Bakery" selected. |
| Steps | 1. Tap "All". |
| Expected | "All" is selected and "Bakery" is not. "40 items". Espresso is the first row. |
| Automated by | — |
| Status | Not automated |

### MENU-024 Tapping the selected filter again keeps it selected

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu, "Coffee" selected. |
| Steps | 1. Tap "Coffee" again. |
| Expected | "Coffee" stays selected and "16 items" stays. It does not switch back to "All". |
| Automated by | — |
| Status | Not automated |

### MENU-025 Quick taps across filters end on the last one tapped

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Tap Tea, Bakery, Coffee, Tea, Bakery as fast as possible. |
| Expected | Only "Bakery" is selected. "12 items", all bakery rows. |
| Automated by | — |
| Status | Not automated |

## Leaving the menu and coming back

### MENU-026 Search, filter and scroll position are kept after opening an item

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Tap "Tea". 2. Type "chai". 3. Open Masala Chai. 4. Go back (Back button or "Back to menu"). |
| Expected | The menu still shows "Tea" selected, "chai" in the search box and Masala Chai only. |
| Automated by | — |
| Status | Blocked: product decision. Today the menu comes back with an empty search, "All" and the list scrolled to the top, with either way of going back. Reported as a probable bug. |

### MENU-027 The filter is kept after visiting another tab

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Tap "Tea". 2. Tap the Cart tab. 3. Tap the Menu tab. |
| Expected | "Tea" is still selected. |
| Automated by | — |
| Status | Blocked: product decision. Today the menu comes back with "All" selected. Same cause as MENU-026. |

## Favourites

### MENU-028 A long press marks a favourite

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu, no favourites. |
| Steps | 1. Press and hold Espresso for one second. |
| Expected | A star appears before the name: "★ Espresso". The item page does not open. The row is announced as "Espresso, $3.00, favorite". |
| Automated by | `tests/menu/menu.spec.ts` › a long press marks a favourite |
| Status | Automated |

### MENU-029 A second long press removes the favourite

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu, Espresso marked as a favourite. |
| Steps | 1. Press and hold Espresso for one second. |
| Expected | The star disappears. The row is announced as "Espresso, $3.00". |
| Automated by | — |
| Status | Not automated |

### MENU-030 A short press opens the item and does not mark it

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu, no favourites. |
| Steps | 1. Press Scone for about a third of a second. 2. Go back. |
| Expected | Step 1 opens the Scone page. After step 2, Scone has no star. |
| Automated by | — |
| Status | Not automated |

### MENU-031 Two quick long presses leave the item unmarked

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu, no favourites. |
| Steps | 1. Press and hold Bagel for one second. 2. At once, press and hold it again. |
| Expected | Bagel has no star. |
| Automated by | — |
| Status | Not automated |

### MENU-032 A favourite stays marked through search, filters, item pages and tabs

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu, Espresso marked as a favourite. |
| Steps | 1. Tap "Coffee". 2. Open Americano and go back. 3. Tap the Cart tab, then the Menu tab. 4. Type "esp". |
| Expected | After every step, Espresso shows "★ Espresso". |
| Automated by | — |
| Status | Not automated |

### MENU-033 Favourites are kept after the app is closed and reopened

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in with "Remember me" on, on the menu. |
| Steps | 1. Mark Flat White as a favourite. 2. Close the app completely. 3. Open it again. |
| Expected | The menu opens without signing in, and Flat White shows "★ Flat White". |
| Automated by | — |
| Status | Blocked: product decision. Today the sign-in is kept but the star is gone. Leaving the app with the Back button (MENU-007) loses it too. Reported as a probable bug. |

### MENU-034 Rotating the phone keeps the filter and favourites

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu, Espresso marked as a favourite, "Coffee" selected. |
| Steps | 1. Turn the phone to landscape. 2. Turn it back to portrait. |
| Expected | In both orientations "Coffee" is selected, "16 items", and "★ Espresso" is shown. |
| Automated by | — |
| Status | Not automated. In landscape the list shows only about one and a half rows, because the header does not scroll away. Worth a look by design; not a test failure. |
