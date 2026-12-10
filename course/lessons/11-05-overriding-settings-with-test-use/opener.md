# 11.5 Overriding settings with test.use: opener

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a designer leaning over a tester's shoulder: "Can I get a picture of the sign-in screen after every run? Even when it passes?"; the tester looks at the config file, which is used by two hundred tests): "Here's a request you'll get. A designer wants a picture of the sign-in screen after every run, even the green ones. Easy: set screenshot to on. But in the config, that's on for all two hundred tests. Now everyone's report is full of pictures nobody asked for."

2 (whiteboard metaphor: a house with central heating set to 21 degrees on a big thermostat in the hall, and one room with its own small radiator dial turned up to 24): "Think of a house with central heating. The thermostat in the hall sets the whole house. But the bathroom has its own little dial on the radiator. Turn it up, and only the bathroom gets warmer. The hall thermostat doesn't change."

3 (labeled diagram, three nested boxes: the outer box "mobilewright.config.ts: use", inside it "a test file: test.use", inside that "a describe block: test.use"; an arrow shows the inner one wins): "Mobilewright has the same three levels. The config's use is the hall thermostat. Test dot use at the top of a file is one room's dial: it changes that file only. And test dot use inside a describe block changes just the tests in that block. The closest one wins."

4 (a sticky note on the thermostat: "some dials only exist in the hall"): "But there's a catch: a few settings only exist on the hall thermostat. You can't change them from inside one room. We'll hit one of those on purpose, so you know the error when you see it."

5 (the bathroom dial turns, the room glows warm): "Let's see it in code."
