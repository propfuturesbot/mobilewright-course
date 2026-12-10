# Report: exploring the Menu

Explored on the Android emulator (Pixel 8, API 36) on 10 December 2026: the list, search, the category filters and favourites. Scenarios: [menu.md](menu.md).

## Numbers

- **34 scenarios** written, MENU-001 to MENU-034.
- **2 are P1** (MENU-001, MENU-002). Both are already automated, so **0 P1 scenarios are not automated**.
- 7 are automated, 23 are not automated, 4 are blocked (1 by missing test IDs, 3 by a product decision).
- By priority: P1 2, P2 13, P3 19.

## Probable bugs

| # | Step | Expected | Actual | Scenario |
| --- | --- | --- | --- | --- |
| 1 | Type "esp" (or "chai", or "ccino") in the search box. | The count shows "1 item". | The count shows "1 items". | MENU-017 |
| 2 | Tap "Tea", type "chai", open Masala Chai, go back with the Back button or "Back to menu". | The menu still shows "Tea", "chai" and the same scroll position. | Search empty, "All" selected, list scrolled to the top. The customer has to search again. | MENU-026 |
| 3 | Sign in with "Remember me" on, mark Flat White as a favourite, close the app and open it again. | Flat White still shows a star. | The customer is still signed in, but the star is gone. Leaving with the Back button loses it too. | MENU-033 |

Bugs 2 and 3 might be intended. A person should decide before these scenarios are automated. Related, and also possibly intended: switching tabs resets the filter to "All" (MENU-027), and search matches item names only, so "tea" does not find Masala Chai (MENU-016).

Smaller things, not bugs:

- No way to clear the search in one tap. A 140-character search takes 140 Backspaces or a long press and Cut.
- In landscape the fixed header leaves room for only about one and a half rows (MENU-034).
- A favourite has no feedback beyond the star, and there is no way to see only favourites.
- Outside this feature: the Scone page offers Small, Medium and Large sizes, as drinks do.

## Elements that need a test ID

| Element | Where | Why it matters | Suggested ID |
| --- | --- | --- | --- |
| Item name text in a row | every menu row | MENU-003. Today the name is reachable only through the row's spoken label. | `menu-item-<id>-name` |
| Price text in a row | every menu row | MENU-003 | `menu-item-<id>-price` |
| Category text in a row | every menu row | MENU-003 is blocked by this. MENU-021 cannot check that every row says "Tea". | `menu-item-<id>-category` |
| Favourite star | before the name in a favourite row | `MenuScreen.favoriteRow` finds favourites by spoken label, the one text locator in the screen object. A star with its own ID, or a "selected" state on the row, would remove it. | `menu-item-<id>-favorite` |

Everything else used here already has an ID: `menu-title`, `menu-search`, `menu-filter-*`, `menu-count`, `menu-list`, `menu-empty`, `menu-spinner`, `menu-item-<id>`, `item-back`, `tab-*`.

## What to automate first

1. **MENU-029 (removing a favourite) and MENU-032 (a favourite stays marked).** P2, nothing in the way, and they reuse `toggleFavorite`. Today only marking is tested, so a favourite that never comes off would go unnoticed.
2. **MENU-018 (search and filter together) and MENU-023 ("All" brings everything back).** P2, two short tests with existing getters. These are the combinations customers actually use, and neither is tested.
3. **MENU-005 and MENU-006 (back to the menu, on-screen button and Back button).** P2. Every order passes through this. `ItemScreen.goBack()` already covers both phones.
4. **MENU-017 ("1 item").** P3, but one line, and it should fail today until the app is fixed. Write it once the bug is filed, so the test tracks the fix.

Leave MENU-026, MENU-027 and MENU-033 until someone decides what the app should do. Leave MENU-003 until the row texts have IDs.

## How I explored

- Signed in through the form, because I needed to test with and without "Remember me". I signed out at the end, so the emulator is not left signed in.
- Read screens as text throughout. I took screenshots only for the empty state, the long search, landscape layout and to confirm the keyboard was covering the tab bar.
- Not tried: denying a permission (the menu asks for none), slow loading or a network failure (the menu has no network error state to reach), and iOS.
