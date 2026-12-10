# 11.4 Projects, iOS and Android in one config: opener

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (whiteboard story: a config file with three lines circled in red, "platform", "deviceName", "installApps", and a hand flipping each one from iOS to Android, one at a time; a fourth hand forgets one and a red cross appears): "Last lecture left us with a config that works, for one phone at a time. To switch to Android, three lines have to change together. Forget one, and you get an iPhone app on an Android phone. Nobody wants to do that by hand before every run."

2 (whiteboard metaphor: back to one recipe and two kitchens, but now each kitchen has its own label on the door, "ios" and "android", and a list on the wall: "oven: gas" / "oven: electric"; a shared pantry in the middle labelled "same for both"): "Remember the recipe and the two kitchens. What we actually want is both kitchens, set up and ready, side by side. Each with its own oven. And one shared pantry in the middle, for the things both kitchens use."

3 (isometric scene: the config as a building; a ground floor labelled "shared: testMatch, bundleId"; two rooms on top labelled "project: ios" and "project: android", each holding "platform", "deviceName", "installApps"): "In the config, each kitchen is a project. A project has a name, and its own settings: the platform, the device, the app file. And the shared pantry is simply the top of the file: anything that's the same on both phones, written once."

4 (one test card goes in; two result cards come out, stamped "[ios]" and "[android]"): "Then one command runs every test once per project. One test file in, two results out, one for each phone. And when you want just one phone, you ask for its project by name."

5 (the building's two rooms light up together): "Let's rebuild our config with two projects. Let's see it in code."
