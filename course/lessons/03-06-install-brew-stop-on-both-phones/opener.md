# 3.6 Install Brew Stop on both phones (opener, about 75 s)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (intro: the title over two phones, each with the Brew Stop coffee-cup icon on the home screen): "Both phones are running. But there's nothing to test on them yet. So let's get Brew Stop onto both of them."

2 (whiteboard story: a tester tests yesterday's version of the app by mistake; a bug report says 'fixed', but the phone still shows the old screen): "Here's a mistake that wastes whole afternoons. You test an app, report a bug, and the developer says: that's fixed, you're on an old build. The phone had yesterday's app on it, and nobody noticed."

3 (board metaphor: a hotel room being made up before each guest checks in: fresh towels, the same layout every time): "Think of a hotel room. Before every guest arrives, it's made up the same way. Nobody checks in to the last guest's mess. Mobilewright can do that for your app. Before the tests run, it installs the build you point it at, so every run starts with the right version."

4 (MotionCraft diagram that builds: 'apps/BrewStop.apk' -> Android phone; 'apps/BrewStop-sim.zip' -> iPhone simulator; above both, a config line 'installApps' with arrows down to each): "The built apps are already in the project, in the apps folder. An A-P-K file for Android, and a zipped app for the iPhone simulator. One setting in the config, install apps, tells Mobilewright which file goes to which phone."

5 (whiteboard: a hand holding a screwdriver next to the same two files): "That's the automatic way. But it's worth knowing how to do it by hand too, because one day you'll want to check which build is really on a phone. Let me show you both in the terminal."
