# 32.2 The evidence an agent needs

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, info_cards, board_narrative_scene]

1 (whiteboard metaphor: a detective at a crime scene with numbered evidence markers on the floor: 1, 2, 3, 4): "In the last lecture, I said a diagnosis must show its evidence. So where does the evidence come from? Think of a detective arriving at a scene. Before anyone has a theory, someone puts little numbered markers next to everything that might matter."

2 (whiteboard story: a failed test run; after it, files appear on the floor of a room: a sheet 'junit.xml', a note 'error-context.md', a photo 'screenshot', a map 'view tree'): "A failed test run leaves its own markers behind. Files, on disk, that say what happened. And the good news is, we set most of them up back in section 15, when we learned to debug a failure by hand."

3 (info cards, five cards: 'which test, which phone: junit.xml', 'the error and the source: error-context.md', 'what the screen looked like: screenshot', 'what was on the screen: view tree', 'what changed: the diff'): "Five pieces. Which test failed, on which phone. The error, and the line of the test where it happened. A picture of the screen. The list of every element that was on the screen. And in CI, what the pull request changed."

4 (whiteboard: the same five cards, now handed to a small robot with a magnifying glass): "An agent needs exactly the same five things you would. Nothing magic. So let's break a test on purpose, and go through what it leaves behind, one file at a time."
