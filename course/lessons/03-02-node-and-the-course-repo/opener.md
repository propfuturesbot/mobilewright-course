# 3.2 Node and the course repo (opener, about 80 s)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (intro: the title over a terminal window and a folder called mobilewright-course): "Let's lay the first layer: Node, and the course project. And I want to start with a story you'll hear on every team."

2 (whiteboard story: two developers at two desks; the left laptop shows a green tick, the right one a red cross; a speech bubble from the left: 'Works on my machine'): "Two people run the same tests. One gets green, the other gets red. Same code. After an hour of digging, it turns out they had different versions of the tool installed. Nobody did anything wrong. Their machines just drifted apart."

3 (board metaphor: a recipe card that says not just 'flour' but 'Brand X flour, 500 g', next to a sealed bag with the same label): "Here's how we stop that. Think of a recipe that doesn't just say 'flour', but names the exact brand and weight. Anyone who follows it bakes the same cake. Our project has a recipe like that, a lock file. It names the exact version of Mobilewright, and of everything it needs."

4 (MotionCraft diagram that builds: 'package-lock.json' -> 'npm ci' -> 'node_modules / mobilewright 1.0.1' -> 'npx mobilewright' -> a terminal printing '1.0.1'): "So the flow is simple. The lock file goes into one command, npm C-I. It installs exactly those versions into the project. And then npx runs the copy that's inside the project, not some other copy on your computer. Same recipe, same version, on every machine."

5 (whiteboard: an empty Mac terminal, the cursor blinking): "And it all starts with Node, because npm comes with it. Let me show you this in the terminal."
