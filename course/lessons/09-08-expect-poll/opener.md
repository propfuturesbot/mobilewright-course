motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard: the cold kettle photo from the last lecture; a question mark appears next to it: 'a plain value check... that waits?'): "Last time we split assertions into two kinds. Screen assertions, which wait. And plain value assertions, which check once. But sometimes you need something in between. A plain value check that also waits."

2 (whiteboard story: a menu with 40 items; a search for 'latte' shrinks it; a tester looks for an assertion called 'toHaveFewerItems' in a list of matchers and finds nothing; a calendar flips seasons and the menu size changes): "Here's an example. You want to check that searching makes the menu shorter. Not shows six items. Just fewer than before, because the menu changes every season. There's no to have fewer items assertion. You could read the number and compare it yourself, but you saw last time what happens when you read too early."

3 (board metaphor: a car on a long road; a child in the back seat with a speech bubble 'are we there yet?'; the answer 'no' several times along the road, then 'yes' at a house, and the bubbles stop): "So picture a long car trip, with a child in the back seat. Every few minutes: are we there yet? No. A bit later: are we there yet? No. And then, one time, the answer's yes, and the asking stops."

4 (diagram that builds: a loop, 'call your function' → 'check the answer' → if wrong, 'wait 0.1 s, 0.25 s, 0.5 s, 1 s...' → back to 'call your function'; an exit arrow 'right: pass'; a stopwatch '5 s: fail with the last answer'): "Expect dot poll is that child. You give it a question, written as a function. It asks, checks the answer, and if the answer's wrong, it waits a little, and asks again. Until it's right, or time runs out. Let's write one."
