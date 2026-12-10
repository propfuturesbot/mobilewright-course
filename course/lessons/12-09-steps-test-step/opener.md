# 12.9 Steps: test.step (opener)

motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison]

1 (whiteboard story: an HTML report with one failed test; under it a long flat list of forty actions: "tap", "fill", "tap", "expect", "tap"... with the red one buried at number 31; a tired developer scrolling with a magnifying glass): "Last lecture ended with a promise: long tests that still read well. Here's the problem. A test fails in CI. You open the report, and you get a flat list of forty taps, fills and expects. The red one is number thirty-one. Before you can even think about the bug, you have to work out what the test was in the middle of doing."

2 (board metaphor: a recipe card with numbered headings, "1. Make the dough", "2. Let it rise", "3. Bake"; under each heading, small greyed-out lines of detail; a red mark next to "2. Let it rise"): "A good recipe doesn't list forty actions. It has headings. Make the dough. Let it rise. Bake. The small steps sit under each heading. So when the bread comes out flat, you know straight away it went wrong while it was rising. test dot step gives your test those headings."

3 (board comparison, side by side: on the left, the flat list of actions; on the right, the same actions folded under four named steps, "open a cart with two items", "check the starting total", "add a second espresso", "check the new total", with the failing one expanded and red): "On the left, a report without steps. On the right, the same test with four steps, each one a plain sentence. The failure sits under add a second espresso, or check the new total, and you know what broke before you've read a single locator. This repo's flows wrap every task in a step, for exactly this reason."

4 (spotlight on one line of code on a card: await test.step('add a second espresso', async () => { ... }), with the step name underlined): "And it costs one line per step. A name, and a function holding the actions that belong under it. We'll write one cart test as four steps, then break the last one and see what the report tells us. Let me show you this in code."
