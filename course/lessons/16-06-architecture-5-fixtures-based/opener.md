# 16.6 Architecture 5: fixtures-based (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: the test from 16.4, with its eight lines of "new LoginScreen(...)", "new MenuScreen(...)", "new AddToCartFlow(...)" highlighted in orange; the same eight lines then appear at the top of ten more files): "Two lectures ago, flows made our test read like the task. But every test still started with eight lines of wiring: build five screens, then build two flows, and hand each flow the right screens. Copy that into a hundred files, and you've got a new kind of mess."

2 (board metaphor: the restaurant again; a waiter at the pass calls "table four, the soup"; behind him the kitchen has the soup ready on a tray, with spoon and bread; the waiter never goes into the kitchen): "Remember the restaurant from lecture 12.3? The waiter asks for the soup by name, and the kitchen has it ready. That's a fixture. And here's the nice part: you already know how they work. Screen, device and platform have been fixtures since your very first test."

3 (labeled diagram that builds: on the left a box "src/fixtures" containing small labelled trays: "loginScreen", "menuScreen", "itemScreen", "cartScreen", "tabs", "auth", "order"; on the right, a test box that says "async ({ auth, order, cartScreen })"; arrows deliver only those three trays; the others stay on the shelf, greyed out, labelled "not asked for, not built"): "So architecture five isn't really a new place to put code. It's a new way for a test to get it. The screens and flows stay exactly where they are. The runner builds them, and hands each test only what it asks for, by name. Ask for auth and cart screen, and that's all that gets built."

4 (whiteboard: two short labels side by side, "1-4: where code lives" and "5: how a test gets it", joined with a plus sign): "That's why fixtures combine with the others. The first four architectures answer where the code lives. Fixtures answer how a test gets it. And this repo's framework uses one of them already. Let me show you this in code."
