# Scenarios: menu

Feature folder: `tests/menu/`. Format: see [README.md](../../../docs/scenarios/README.md).

| ID | Title | Priority | Status |
| --- | --- | --- | --- |
| MENU-001 | The menu shows every item | P1 | Automated |
| MENU-002 | A search narrows the list | P2 | Automated |
| MENU-003 | A search with no match says so | P2 | Automated |
| MENU-004 | A category filter shows only that category | P2 | Automated |
| MENU-005 | The last item can be reached by scrolling | P3 | Automated |
| MENU-006 | A long press marks a favourite | P3 | Automated |
| MENU-007 | A search ignores letter case | P3 | Not automated |
| MENU-008 | A search of only spaces shows the whole menu | P3 | Not automated |
| MENU-009 | A search and a category filter work together | P2 | Not automated |
| MENU-010 | A second long press removes the favourite | P3 | Not automated |
| MENU-011 | Android Back from a drink returns to the menu | P2 | Not automated |
| MENU-012 | An emoji in the search finds nothing | P3 | Not automated |

---

### MENU-001 The menu shows every item

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P1 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Wait for the menu to load. |
| Expected | "40 items" is shown. Espresso is in the list. |
| Automated by | `tests/menu/menu.spec.ts` › shows the whole menu |
| Status | Automated |

### MENU-002 A search narrows the list

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "latte" in the search box. |
| Expected | "6 items" is shown. Latte is in the list. Espresso is not. |
| Automated by | `tests/menu/menu.spec.ts` › search narrows the list |
| Status | Automated |

### MENU-003 A search with no match says so

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Negative |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "pizza" in the search box. |
| Expected | "Nothing matches your search" is shown. |
| Automated by | `tests/menu/menu.spec.ts` › a search with no match says so |
| Status | Automated |

### MENU-004 A category filter shows only that category

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Tap "Tea". |
| Expected | "12 items" is shown. Masala Chai is in the list. |
| Automated by | `tests/menu/menu.spec.ts` › a category filter shows only that category |
| Status | Automated |

### MENU-005 The last item can be reached by scrolling

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Scroll to the end of the list. 2. Open Scone. |
| Expected | The Scone page shows $2.25. |
| Automated by | `tests/menu/menu.spec.ts` › the last item can be reached by scrolling |
| Status | Automated |

### MENU-006 A long press marks a favourite

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Long-press Espresso. |
| Expected | Espresso shows a star. |
| Automated by | `tests/menu/menu.spec.ts` › a long press marks a favourite |
| Status | Automated |

### MENU-007 A search ignores letter case

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "LATTE" in the search box. |
| Expected | "6 items" is shown, the same as for "latte". |
| Automated by | — |
| Status | Not automated |

### MENU-008 A search of only spaces shows the whole menu

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type three spaces in the search box. |
| Expected | "40 items" is shown. |
| Automated by | — |
| Status | Not automated |

### MENU-009 A search and a category filter work together

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Functional |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "latte" in the search box. 2. Tap "Tea". |
| Expected | "2 items" is shown: Matcha Latte and Turmeric Latte. |
| Automated by | — |
| Status | Not automated |

### MENU-010 A second long press removes the favourite

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Functional |
| Preconditions | Signed in, on the menu. Espresso is a favourite. |
| Steps | 1. Long-press Espresso. |
| Expected | Espresso no longer shows a star. |
| Automated by | — |
| Status | Not automated |

### MENU-011 Android Back from a drink returns to the menu

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P2 |
| Type | Platform |
| Preconditions | Signed in. Espresso is open. Android only. |
| Steps | 1. Press the hardware Back button. |
| Expected | The menu is shown again. The search box is empty and "All" is selected. |
| Automated by | — |
| Status | Not automated |

### MENU-012 An emoji in the search finds nothing

| Field | Value |
| --- | --- |
| Feature | Menu |
| Priority | P3 |
| Type | Edge |
| Preconditions | Signed in, on the menu. |
| Steps | 1. Type "☕" in the search box. |
| Expected | "Nothing matches your search" is shown. The app does not crash. |
| Automated by | — |
| Status | Not automated |
