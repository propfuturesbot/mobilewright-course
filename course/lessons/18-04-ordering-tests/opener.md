# 18.4 Ordering tests

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a customer orders one large latte, the receipt shows $5.00; next frame, the same customer taps "+" and the total doesn't change; next frame, she taps Cancel on "Place order?" and still gets an order number; her face gets crosser each frame): "Ordering is where bugs cost real money. A total that doesn't update when you tap plus. A Cancel button that places the order anyway. A cart badge that says two when there are three. None of these crash the app. They just quietly make customers angry, or cost the shop money."

2 (board metaphor: a supermarket checkout; the cashier scans items, the screen adds them up; a customer checks the receipt line by line against a shopping list that already has the prices written next to each item): "Testing a cart is like checking your receipt at the supermarket. You don't just glance at the total. You already know what each thing costs, so you can say what the total should be before the cashier tells you. Our test data is that shopping list, with the prices written next to each item."

3 (board comparison: two receipts; one with "$5.00" written by hand, the other with "latte 4.00 + large 1.00"; a price tag changes the latte to 4.50; the hand-written receipt gets a red cross in twelve places, the other one updates itself): "And here's why we never type a price into a test. Say a latte goes up by fifty cents. If the tests say five dollars, you're hunting through the suite for every five dollars that meant a large latte. If they say price of latte, large, you change one line in the data, and every test is right again."

4 (labelled diagram that builds: order.spec.ts in the middle; on the left, two ways in: "through the menu (auth.startSignedIn, order.addFromMenu)" and "straight into the cart (order.startWithCart, a deep link)"; on the right, the checks: "price: priceOf / money", "dialog: placeOrderAnd('accept' | 'dismiss')", "tab badge: Cart (2)"): "So the ordering tests come in two kinds. Some go through the menu, the way a customer does, because that's what they test. Others jump straight into a full cart with a deep link, because they're only about the cart. And every expected price is worked out from the data, never typed in. Let's look at the file."
