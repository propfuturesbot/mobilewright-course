# 17.10 Layer 6: src/fixtures (opener)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (whiteboard story: the test from 16.4 with eight lines of "new LoginScreen(screen, platform)", "new AddToCartFlow(menuScreen, item, tabs, cart)" at the top; a developer adds a sixth argument to OrderFlow's constructor, and forty test files light up with red squiggles): "In 16.4, every test built its own screens and flows. Eight lines of wiring. Now imagine the order flow needs one more screen. You add one argument to its constructor, and forty test files stop compiling. Every one of them built the flow by hand."

2 (board metaphor: the building's sixth floor drawn as a concierge desk in a lobby; guests (tests) ask "auth, please", "the cart screen, please"; the concierge calls the floors below and hands over exactly what was asked for, nothing more): "So the sixth floor is a concierge. A test walks up and asks for what it needs by name: the auth flow, please, and the cart screen. The concierge knows how to put each one together, and on which phone, and hands over exactly that. Nothing the test didn't ask for."

3 (diagram: two tests side by side; the left one asks for "cartScreen" and a small tray arrives holding only cartScreen; the right one asks for "order" and a bigger tray arrives holding the order flow, with menuScreen, itemScreen, cartScreen, tabs and navigator stacked underneath it, built automatically): "And the concierge is clever about it. Ask for the cart screen, and you get just that. Ask for the order flow, and it notices the order flow needs four screen objects and the navigator, builds those first, and hands you the finished flow. You never have to know what's inside."

4 (isometric scene: the whole building lit up; on the sixth floor a single file "src/fixtures/index.ts" with arrows reaching down to every floor below; on the seventh floor, test files with one import line each pointing only at the sixth floor; the floors below are greyed for the tests, labelled "out of reach"): "That concierge is one file: src fixtures index dot T S. It's the only floor that reaches into every floor below it. And it's the only thing the tests are allowed to import. You met the idea in 12.3, and used it in 16.6. Now let's read the real thing. Let me show you this in code."
