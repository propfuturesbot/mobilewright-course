# 5.3 Functions and arrow functions (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a barista working out a price on a notepad: 'Latte 4 + Large 1 = 5', then again for an Espresso, then again for a Chai, the notepad filling with the same sum): "In the last lecture, we worked out the price of a Large latte by hand: four, plus one. Fine for one drink. But Brew Stop has forty items and three sizes, and our tests will check prices all the time. Writing the same sum again and again is how mistakes creep in. So we want to write it once, give it a name, and reuse it."

2 (board metaphor: a coffee machine with two slots on top labelled 'base price' and 'extra', and a cup coming out at the bottom labelled 'total'; a button on the front labelled 'priceOf'): "That's a function. Think of a coffee machine. You put things in the top, press the button, and something comes out at the bottom. You don't care how it works inside each time. You just know: put in a base price and an extra, and out comes the total. The things you put in are called parameters, and what comes out is the return value."

3 (diagram moves: the long form `function priceOf(base, extra) { return base + extra; }` slides and shrinks into the short form `(amount) => ...`; an arrow glows; then a test line appears: `test('signs in', async ({ screen }) => { ... })` with the same arrow glowing): "And there are two ways to write a function. The long way, with the word function. And a short way, called an arrow function, because of this little arrow. Here's why the short form matters to us. Every single test in this course is written with one. That test line you saw in lecture one? The part after the name is an arrow function. So once you can read arrows, you can read tests."

4 (whiteboard: the coffee machine next to an editor tab 'functions.ts'): "So let's build our price machine, and then a tiny version of the test function itself. Let me show you this in code."
