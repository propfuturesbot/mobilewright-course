# 5.7 Types: the editor catching your mistakes (opener)

motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison]

1 (whiteboard story: a test runs on two phones for three minutes, then fails on the very last line with 'Huge is not a size'; a clock shows three minutes wasted; the tester groans): "Here's a frustrating way to find a typo. You start the test run. The app installs, the phones start, the test signs in, adds a drink, and then, three minutes later, it fails on the very last line, because you typed a size that doesn't exist. Three minutes, for a typo. What if your editor could have told you before you ran anything at all?"

2 (board metaphor: a paper order form at a cafe with tick boxes for size: Small, Medium, Large; someone tries to write 'Huge' in the margin and the barista circles it in red before the order goes to the kitchen): "Think of a cafe order form with tick boxes: Small, Medium, Large. You can't order a Huge, because there's no box for it. And if you scribble it in the margin, the person at the till circles it in red before it ever reaches the kitchen. That's what types are. You describe what a value is allowed to look like, and the editor circles anything that doesn't fit."

3 (board comparison, two columns: 'Without types: find the mistake when the test runs, minutes later' and 'With types: a red squiggle as you type, zero seconds later'; the second column is highlighted): "So it's a trade. Without types, you find the mistake when the code runs, which for a mobile test can be minutes later, on a phone. With types, the mistake gets a red squiggly line the moment you type it. Every red squiggle is a bug found before you ran anything. And the good news is, Mobilewright is fully typed, so your editor already knows what screen and get by test ID can do."

4 (whiteboard: the order form next to an editor tab 'types.ts' with a small red squiggle under one word): "So let's write the Brew Stop sizes as a type, make a mistake on purpose, and see who catches it. Let me show you this in code."
