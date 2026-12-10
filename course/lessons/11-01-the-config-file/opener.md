# 11.1 The config file: opener

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (whiteboard story: two teammates at one desk; one says "the tests pass on my iPhone", the other says "they fail on my Android". Between them, one test file, identical on both laptops): "Welcome to section eleven. Here's a scene from every team that tests on two platforms. Same test file. One person says it passes, the other says it fails. And the test isn't the difference. Something else decided which phone it ran on, which app it opened, and how long it waited."

2 (whiteboard metaphor: one recipe card in the middle; on the left a kitchen with a gas oven, on the right a kitchen with an electric oven; arrows from the recipe to both kitchens): "Think of one recipe and two kitchens. The recipe is the test: what to do, and what it should look like at the end. The kitchen is where you cook it: which oven, which pans, how hot. You don't rewrite the recipe for every kitchen. You set up the kitchen."

3 (isometric scene: a project folder as a small building; one room labelled "tests/" full of recipe cards; a control room labelled "mobilewright.config.ts" with dials: "which files", "which phone", "which app", "how long"): "In Mobilewright, the kitchen is one file: mobilewright dot config dot T S. It sits in the root of your project, and every run reads it first. Which files are tests. Which platform. Which app. How long a test may take."

4 (the control room zooms in; the dials become four short code lines appearing one by one: testDir, testMatch, platform, bundleId): "Over this section, we'll go through every setting in it, until one suite runs on an iPhone and an Android phone, alone or both together. And we start with the first few lines, the ones every config has."

5 (the recipe card slides into the control room; one oven lights up): "So let's open an empty config file and write it, line by line. Let's see it in code."
