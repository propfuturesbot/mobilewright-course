# 31.3 Allure: steps, features and severity

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_comparison, board_metaphor, diagram_moves]

1 (comparison board: left, a report line 'cart.spec.ts › adds a small Espresso to the cart'; right, a tree 'Ordering > Add a drink to the cart > critical'): "We've got an Allure report now. But look at how it's organised. By file. Cart dot spec dot T S. That's how we think about it. A product owner thinks in features: ordering, sign in, settings. And they want to know: if this fails, how bad is it?"

2 (whiteboard metaphor: a supermarket; the same products stacked by supplier on the left, and by aisle with signs on the right): "Think of a supermarket. You could stack the shelves by supplier. That's how the warehouse sees it. But customers walk the aisles: dairy, bakery, drinks. Same products, organised the way people look for them."

3 (MotionCraft diagram: a test file with three labels attached: 'feature: Ordering', 'story: Add a drink to the cart', 'severity: critical'; then three step boxes 'Sign in', 'Add a small Espresso', 'The cart shows the price' appear inside the test): "So we add three labels to a test. A feature, a story and a severity. And we split the test into named steps, so the report reads like what the customer did, not like the code we wrote."

4 (whiteboard story: a failing test in a report reads "critical: Ordering > Add a drink to the cart"; a manager immediately calls a meeting; next to it a failing "trivial" test is calmly added to a to-do list): "And here's why it's worth the two minutes. When a test fails, the label tells people how to react. A critical failure in Ordering gets fixed today. A trivial one goes on the list for next week. Without labels, every red test looks equally urgent, and that means none of them are."

5 (whiteboard: an arrow from the labelled test file to an Allure 'Behaviors' page with a tree): "None of this changes what the test does on the phone. It only changes how the report reads. Let's write it."
