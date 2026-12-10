# 12.2 beforeAll, afterAll and why to use them rarely (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: two test cards linked by an arrow labelled "uses what test 1 left behind"; test 1 "renames the customer to Asha", test 2 "expects the menu to say Hi Asha"; a stopwatch icon and the label "saves 10 seconds!"): "In the last lecture, before each and after each ran around every single test. So it's tempting to think: why repeat the setup every time? Let one test rename the customer to Asha, and let the next test check that the menu says Hi Asha. Saves a few seconds. I've seen this on real teams, and it always ends the same way."

2 (the same two cards; test 2 is run alone with a filter, and turns red; then the cards are shuffled into a different order, and test 2 turns red again; finally a third card shows a phone being restarted between the tests, and test 2 is red a third time): "Run test two on its own, and it fails, because nobody renamed anyone. Run the tests in a different order, or on two workers, and it fails. And with Mobilewright there's a third reason. The app is restarted before every test, so whatever test one did in the app's memory is already gone by the time test two starts."

3 (board metaphor: a relay race; the second runner stands waiting with an open hand, but the first runner went off to a different track; the baton lies on the ground): "It's a relay race where the second runner can't start until the first one hands over the baton. If the first runner is late, or on another track, the second runner just stands there. Good tests aren't relay runners. Each one runs the whole race by itself."

4 (diagram that builds: a timeline per worker: "worker 0" row with "beforeAll" once at the start, then test, test, test, then "afterAll" at the end; a second row "worker 1" with its own beforeAll and afterAll; an arrow labels "once per worker, not once per run"): "So where do before all and after all fit? They run once per worker, around all the tests that worker runs. Not once per run. Once per worker. They're for setup that doesn't touch the app and is the same for every test, like creating a test account through your backend. Brew Stop has no backend, so we'll keep it small. Let me show you this in code."
