# 16.4 Architecture 3: flows on top of screens (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves, chain_reveal]

1 (whiteboard story: six test files side by side, all built from screen objects; the same five highlighted lines at the top of each: "openItem, choose, add, goBack, open cart"; one file's copy is missing the "wait for added" line and has a small red bug drawn next to it): "Screen objects fixed the test IDs. But look at a suite of them. Test after test starts with the same five lines: open the item, choose a size, add it, go back, open the cart. And when we found out that you have to wait for the added message before going back, we had to fix that in every copy. Someone always misses one."

2 (board metaphor: a recipe card titled "Make a latte" with four steps; next to it, a barista who simply reads "make a latte" off an order ticket, without reading the card): "Think of a café's recipe card. Make a latte: pull a shot, steam the milk, pour, serve. The person taking orders doesn't write those four steps on every ticket. They write make a latte, and the barista knows the recipe. If the recipe changes, you change the card."

3 (diagram that moves: three rows stacked: "tests" on top, "flows" in the middle, "screen objects" at the bottom; arrows go only downwards; a label on the flows row: "tasks that cross screens"; a label on the tests row: "what we check"): "A flow is that recipe card. It's a business task that crosses several screens, like sign in, or add a drink to the cart. Flows sit on top of screen objects and use them. And the tests sit on top of flows. The test says what to do and what to check. The flow says in which order. The screens say how."

4 (chain reveal: "a flow sets up" -> "a test checks" -> a crossed-out arrow "flow checks the result" with the label "a hidden test"): "There's one rule that makes or breaks this. A flow gets the app into a state. It never checks the thing the test is about. Because the moment a flow starts asserting, it becomes a test that nobody can see in the report. Let me show you this in code."
