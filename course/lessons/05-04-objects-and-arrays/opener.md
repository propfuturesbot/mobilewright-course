# 5.4 Objects and arrays (opener)

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_metaphor, board_labeled_diagram, diagram_moves]

1 (whiteboard story: a desk covered in loose sticky notes: 'Latte', '4', '5', 'Espresso', '3', '1'; someone picks up the note '4' and frowns: 'four what? whose price?'): "Here's the problem with loose values. On the last lecture's desk, we had a drink name in one jar and a price in another. Now add forty drinks. Which price goes with which name? Is that four the price, or the ID? Values that belong together should travel together."

2 (board metaphor: a paper order slip from a cafe with labelled boxes: 'id: 5', 'name: Latte', 'price: 4'; next to it, a numbered queue of slips on a rail, slot 0, 1, 2): "Think of an order slip in a cafe. One slip, with labelled boxes: the ID, the name, the price. Everything about that one drink, on one piece of paper. That's an object. And the rail where the slips hang in a row, first, second, third? That's an array. A list, in order. One catch: computers count the first slot as zero, not one."

3 (labeled diagram: the object `{ screen, device }` drawn as a box with two compartments; a hand reaches in and pulls out only the 'screen' compartment; the label reads `({ screen })`): "And there's a third trick in this lecture, and it's the one you've been waiting for. You've seen curly braces around screen in every test. That's called destructuring. The runner hands your test one big object full of useful things, and the curly braces just say: from that object, I only want the one called screen. Reach in, pull it out, done."

4 (whiteboard: an order slip and a rail next to an editor tab 'objects.ts'): "So let's write a drink as an object, the filter buttons as an array, and then pull values out with curly braces, just like a test does. Let me show you this in code."
