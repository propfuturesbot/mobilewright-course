# 26.4 The dependency map

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (whiteboard story: a new joiner types "npm test" on their laptop on Tuesday morning; a red error appears: "No devices found"; they ask a colleague, who says "oh, you need the emulator running, and the env file, and..."): "Tuesday morning. You type npm test for the first time. And it fails, before a single test even runs. You ask a colleague, and they say: oh, you need the emulator running first. And the env file. And, hang on, which Node version have you got?"

2 (board metaphor: a recipe card with the ingredients list at the top, and a kitchen counter with the ingredients laid out next to it; one ingredient is missing, marked with a question mark): "That's a missing ingredients list. A recipe always tells you what to buy before it tells you how to cook. The dependency map is the ingredients list for a test framework: everything it needs from outside the repo, before any of the code makes sense."

3 (isometric scene: the repo as a small house in the middle; around it, connected by pipes: "npm packages", "phones and apps", "environment variables", "GitHub Actions and secrets"): "There are four kinds of things on the list. Packages, with their exact versions. Phones and app files. Environment variables, and what each one does. And CI: which workflows run, when they run, and which secrets they need. Secrets by name, of course. Never the values."

4 (whiteboard: a magnifying glass over a file called ".env.example" next to "env.ts", with a small mismatch highlighted): "And the agent can do something here that a person rarely bothers with. It can compare what the code reads with what the docs and the example env file say. Where they don't match, that's a surprise worth knowing. Let's see what it finds."
