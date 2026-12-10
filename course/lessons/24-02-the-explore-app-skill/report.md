# Menu: exploration report

- Scenarios written: 12 (MENU-001 to MENU-012). One is P1, and it is
  already automated. Six are not automated: two P2, four P3.
- Looks like a bug, or a choice: after opening a drink and going
  back, the search text and the chosen filter are gone, and the menu
  loads again (MENU-011). Step: search "latte", tap "Tea", open
  Matcha Latte, go back. Expected: the same 2 items. Actual: all 40.
- Elements without a test ID: the price and the category shown on
  each menu row. The row's test ID (`menu-item-<id>`) and its label
  ("Espresso, $3.00") cover the name and the price.
- Automate first: MENU-009 (a search and a filter together, P2), then
  MENU-011 (Android Back from a drink, P2). Both are behaviour a
  customer uses every day, and neither has a test.
