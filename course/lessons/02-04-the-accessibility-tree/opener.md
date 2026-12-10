# 2.4 The accessibility tree (opener)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram, board_comparison]

1 (whiteboard story: a designer moves the Sign in button lower and changes its colour from brown to green; next to it, an old-style test that says 'tap at x=196, y=640' now taps empty space, with a red cross): "Here's a story that happens on every team. A designer moves the Sign in button down a little, and makes it green. Looks great. But an old test that tapped at a fixed spot on the screen now taps empty space, and fails. Nothing is broken in the app. The test was just looking at pixels. So how do good tests find a button, if not by where it is?"

2 (board metaphor: a building lobby with a big directory board on the wall: 'Floor 3, Room 12, Accounts'; a visitor reads it and goes straight to the lift, instead of walking every corridor): "Think about walking into a big office building. You don't wander every corridor looking for the accounts team. You read the directory in the lobby. It lists every room, what it is, and where to find it. The phone keeps a directory like that for every screen. It's called the accessibility tree."

3 (labeled diagram, a tree building top-down: 'Sign-in screen' at the top; under it 'Heading: Sign in to Brew Stop', 'Text field: Email', 'Text field: Password', 'Switch: Remember me', 'Button: Sign in'; each leaf gets three small tags: role, label, ID): "It's a tree because it's nested: the screen holds fields and buttons. And every element has a few properties. A role, like button or text field. A label, the words a screen reader says out loud. And often an ID that developers add for tests. The tree exists so screen readers can describe the app, and testing tools read the very same tree."

4 (board comparison, two rows for the same Sign in button: 'iOS: button, label "Sign in", identifier "login-submit"' and 'Android: button, label "Sign in", resource-id "login-submit"'; the two IDs glow): "Now here's the part that matters for us. iPhone and Android both keep this tree, but they use different names for the same things. On iOS, the ID is called the accessibility identifier. On Android, it's called the resource ID. Mobilewright reads the right one on each phone, so you write one locator and it works on both. And because the tree describes what an element is, not where it's drawn, the designer can move that button wherever they like."

5 (whiteboard: the tree from scene 3 next to an editor window, an arrow from the 'Button: Sign in' leaf to a line of code): "So let's use it. We'll find the same Sign in button two ways, by its ID and by its role, and watch the tree change as we fill in the form. Let me show you this in code."
