# 11.3 Installing the app, installApps: opener

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves, info_cards]

1 (whiteboard story: a build server, a brand-new simulator booting on it, an empty home screen; a test arrives and knocks on a door labelled "Brew Stop" but nobody answers): "Here's what happens the first time your tests run on a build server. A brand-new simulator boots up. Clean. Empty. And your test asks it to open Brew Stop, which was never installed. Nothing to open. On your own laptop you'd never notice, because you installed the app by hand weeks ago."

2 (whiteboard metaphor: a stage before a play; a stagehand carries props onto the stage and places them, then the curtain opens and an actor walks on): "Think of a stagehand before a play. Before the curtain goes up, they bring the props on, every night, in every theatre the show tours to. The actors never carry their own chairs on. They just walk on, and the chair is where it should be."

3 (diagram that builds left to right: "find the phone" -> "install the app (installApps)" -> "launch it (bundleId)" -> "your first line"; the second box glows): "In Mobilewright, the stagehand is one option: install apps. You give it the app file, and before your test's first line runs, Mobilewright puts the app on the phone. Then it launches it by its bundle ID, the way it always has."

4 (info cards, three files with icons: "BrewStop.apk -> Android", "BrewStop-sim.zip -> iPhone simulator", "BrewStop.ipa -> a real iPhone (signed)"): "The only thing to get right is which file. Android takes an A P K. An iPhone simulator takes the app, zipped up. A real iPhone takes a signed I P A. We'll see why the zip matters."

5 (the stage lights come up on an iPhone with the Brew Stop icon): "So let's give our config its stagehand. Let me show you."
