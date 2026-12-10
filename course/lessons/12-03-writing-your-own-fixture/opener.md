# 12.3 Writing your own fixture (opener)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram, chain_reveal]

1 (whiteboard story: five test files side by side, each with the same three highlighted lines at the top: "openUrl ... Open ... tap"; then one file gets a red mark where someone changed the timeout to 1 second in only that copy): "By now you've typed the same three lines a lot. Open a deep link, look for the iPhone's Open button, tap it. In a real suite that block ends up in fifty files. Then one day iOS changes the prompt, and you're fixing fifty copies. Or worse, someone fixed one copy and not the other forty-nine."

2 (board metaphor: a restaurant kitchen; a waiter calls "table four, the soup"; behind him a cook has already prepared the soup ("mise en place" sign), and a dishwasher will clear the bowl afterwards): "Think about a restaurant. The waiter doesn't cook. He asks for the soup by name, and the kitchen has it ready. And after the meal, someone else clears the table. The waiter never thinks about either. In Mobilewright, that kitchen is a fixture. You've been using fixtures since your first test. Screen, device and app are all fixtures. Now we make our own."

3 (labeled diagram that builds: a fixture box with three parts stacked top to bottom: "setup" (open link, tap Open, wait for menu), a thick line labelled "use(screen)" with an arrow out to a "test" box, and "teardown" underneath; a note beside the test box: "the test only asks for signedIn"): "A fixture has three parts. Setup, which prepares something. A call to use, which hands it to the test and waits while the test runs. And teardown, which runs after the test, pass or fail, just like after each. The test simply asks for it by name."

4 (chain reveal, left to right: "test.extend" -> "signedIn fixture" -> "every test that asks gets a signed-in menu" -> a small label "Part 4: the framework is built from these"): "We'll build a fixture called signed in. Any test that asks for it gets a screen that's already signed in and sitting on the menu. And here's why this lecture matters more than it looks. In Part 4, the whole company framework is built out of fixtures exactly like this one. Let me show you this in code."
