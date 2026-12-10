# 17.5 Layer 3: src/data (opener)

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a menu board in a café changes "Latte $4.00" to "Latte $4.50"; a wall of test files each with "'$5.00'" highlighted, turning red one by one; a tester with a calculator working out "4.50 + 1.00 = 5.50" forty times): "Remember the flat script in 16.2? It typed five dollars, a price I worked out in my head. Now imagine the café puts the latte up by fifty cents. Forty tests go red. And someone has to work out the new price forty times, by hand, and hope they get every one right."

2 (board metaphor: a café counter; behind it, one price board on the wall; the staff glance at it instead of memorising prices; a manager changes one line on the board and everyone is right instantly): "In a real café, nobody memorises the prices. There's one board on the wall. Staff look at it. When a price changes, the manager changes one line on the board, and everybody's right straight away."

3 (whiteboard story: two test cards, one reading "locked@brewstop.app", the other "users.locked"; a CI badge swaps the account for a different locked account; the first card quietly turns grey and wrong, the second stays right): "And data isn't only about prices. A test that types the locked account's email address has two problems. It doesn't say why that account matters. And when CI swaps in a different locked account, the test is quietly wrong. A test that says users dot locked has neither problem."

4 (labeled diagram that builds: three cards on the third floor of the building, "users: standard, locked, unknown", "menu: drinks, priceOf, money, counts", "places: Tokyo, London, Bengaluru, Reykjavik"; an arrow from "env" on the ground floor into "users"; arrows from all three cards up to a test that says "users.locked", "priceOf(menu.latte, 'Large')"): "That board is our third floor, the data. Users, by role. Drinks, with their IDs and prices, and a function that works out what the app should show. And places for the store finder. Tests ask for data by name, never by typing it. Let me show you this in code."
