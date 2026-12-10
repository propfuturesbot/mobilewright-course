# 16.2 Architecture 1: flat scripts (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a tester on day one with a fresh laptop, writing a first test; a green tick; then a second, a third, a tenth, each a little faster, a small "10 tests, Friday" flag): "Every suite starts the same way. You write a test. It passes. You copy it, change two lines, and you've got your second test. By Friday you have ten, and honestly, it feels great. Nothing to learn, nothing to set up, and every test shows you exactly what it does."

2 (board metaphor: the restaurant kitchen from 16.1, but small: one cook alone at one stove, taking the order, chopping, cooking, plating, and carrying the plate out; a sign on the door "10 seats"): "That's the one-cook kitchen from the last lecture. One person takes the order, chops the onions, cooks, plates, and carries it out. For ten seats, that's not a mistake. It's the fastest way to run a small place."

3 (labeled diagram that builds: one big box labelled "flat.spec.ts"; inside it, four coloured bands appear one by one: "where things are: test IDs", "the data: email, password, prices", "platform differences: if Android", "the checks: expect"): "So what's inside a flat test? Everything. Where each element is, as a test ID. The data: the email, the password, the price. Any difference between iPhone and Android. And the checks. All four live in the test itself, and that's the thing to keep your eye on today."

4 (whiteboard: the same box copied ten times in a grid, the "test IDs" band highlighted in every copy): "Because when you copy a flat test, you copy all four. Let's write today's test as a flat script, run it on both phones, and then count exactly what got copied. Let me show you this in code."
