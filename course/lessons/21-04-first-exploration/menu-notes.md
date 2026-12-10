# Menu screen notes

Explored on the Android emulator (Pixel 8, API 36) with Mobile MCP.
Signed in as demo@brewstop.app. Read with
`mobile_list_elements_on_screen` only.

## What is on the screen

- Screen: `menu-screen`
- Title: "Hi Demo, what would you like?" (`menu-title`)
- Search box: "Search the menu" (`menu-search`)
- Filters (All is selected by default):
  - All (`menu-filter-all`)
  - Coffee (`menu-filter-coffee`)
  - Tea (`menu-filter-tea`)
  - Bakery (`menu-filter-bakery`)
- Item count: "40 items" (`menu-count`)
- List: `menu-list` (a ScrollView)
- Tab bar: `tab-bar` with `tab-menu`, `tab-cart`, `tab-stores`,
  `tab-settings`

## First five items

| # | Item       | Price | Category | Test ID       |
|---|------------|-------|----------|---------------|
| 1 | Espresso   | $3.00 | Coffee   | `menu-item-1` |
| 2 | Americano  | $3.25 | Coffee   | `menu-item-2` |
| 3 | Flat White | $3.50 | Coffee   | `menu-item-3` |
| 4 | Cappuccino | $3.75 | Coffee   | `menu-item-4` |
| 5 | Latte      | $4.00 | Coffee   | `menu-item-5` |

Each item is one button. Its label joins name and price,
for example "Espresso, $3.00".

## Elements with no test ID

Only text views inside elements that do have one:

- Filter captions: "All", "Coffee", "Tea", "Bakery"
- In each item row: the name, the price and the category
- Tab captions: "Menu", "Cart", "Stores", "Settings"

No control lacks a test ID. To read a price, use the item's
label or a child of `menu-item-<n>`. No new test IDs are needed.
