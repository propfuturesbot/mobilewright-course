# 18.5 Store finder tests

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_labeled_diagram, board_metaphor]

1 (whiteboard story: a world map with four pins: Tokyo, London, Bengaluru, Reykjavik; a tester sitting at a desk in one city, holding a phone, a speech bubble: "I can't fly to Tokyo to test this."): "Here's a feature you can't test from your desk. Not the normal way, anyway. Find my nearest store means something different in Tokyo, in London, in Bengaluru, and in Reykjavik, where there's no Brew Stop at all. And you are not flying to Tokyo to check."

2 (board metaphor: a stage with a cardboard backdrop being swapped: Tokyo skyline, then London, then Bengaluru, then a snowy Reykjavik; the actor (a phone with legs) stays in the same spot; a stagehand labelled "setGeolocation" swaps the backdrops, and resets to a blank backdrop between scenes): "So we cheat, like a theatre does. The actor never moves. The stagehand swaps the backdrop: Tokyo, then London, then Bengaluru. That's set geolocation. And between scenes, the stagehand clears the stage, so the next scene doesn't start in the wrong city."

3 (whiteboard story: an iPhone showing a system prompt "Allow Brew Stop to use your location?"; a small test robot stands in front of it, waiting, while a stopwatch runs): "There's a catch, though. Moving the phone doesn't give the app permission to know where it is. The first time the app asks, the phone shows its own prompt: allow Brew Stop to use your location? If nobody answers it, the test just stands there, waiting. So our test has to answer it."

4 (labelled diagram that builds: the places object from src/data as a table with four rows (city, latitude, longitude, nearest store); an arrow labelled "for (const [name, place] of Object.entries(places))" fans out into four test boxes, one per city, Tokyo marked @smoke, the others @regression; a small permission prompt icon labelled "answerPermissionPrompts"; and a yellow sticky note on the whole file: "Android: fixme"): "One more twist. Instead of writing the same test four times, we write it once, in a loop over our list of places, and get one test per city. And I'll be upfront: on our Android emulator, this file is marked fixme, and you'll see exactly why in the code. Let's look at it."
