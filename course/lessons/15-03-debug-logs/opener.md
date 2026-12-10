# 15.3 Debug logs

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a terminal showing a test that has been "running" for a long time, with a spinner and a clock; no error, no screenshot, no view tree yet; a tester tapping her fingers on the desk): "The view tree from the last lecture is great when a test fails at a step. But sometimes there's no step to look at. The test just sits there. Or it fails before your first line even runs. There's no screenshot yet, no tree. Just a spinner. So what's it actually doing?"

2 (board metaphor: an aeroplane's flight recorder, the black box, with a long paper tape coming out of it; each line on the tape has a small tag: "engine", "radio", "landing gear"): "Think of an aeroplane's black box. It records everything, all the time, and each line says which system wrote it: engine, radio, landing gear. Nobody reads it on a good flight. But when something goes wrong, it tells you exactly what happened, in order."

3 (diagram that builds: four boxes labelled "mw:test:fixtures", "mw:device", "mw:web-locator", "mw:driver-mobilecli", each with a small speaker icon that is muted; a dial labelled "DEBUG" turns, and first all speakers switch on, then only "mw:driver-mobilecli" stays on): "Mobilewright has the same thing built in. Each part of it can write a log, under its own name: the test fixtures, the device, the web locator, the driver. They're all muted by default. One environment variable, DEBUG, turns them on. All of them at once, or just the one you care about. Let me show you this in the terminal."
