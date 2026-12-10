# 30.4 TestingBot

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a tester on a Windows laptop with an Android emulator running, and an empty box labelled 'iPhone?'): "If you've been following on Windows, you've had half the course on your machine and the other half on someone else's. Android runs locally. iOS doesn't, because simulators only exist on Macs. This lecture fixes that, and it's the main cloud walkthrough of the section."

2 (whiteboard metaphor: renting a van for moving day, while the car stays in the garage; the van is labelled 'cloud iPhone simulator'): "Remember the car and the van from section 4. You own the car for daily trips, and you rent a van on the day you need one. TestingBot is the van. And what makes it special for us is that it has every kind of phone: real devices, Android emulators, and iPhone simulators."

3 (diagram that builds: 'apps/BrewStop.apk' and 'apps/BrewStop-sim.zip' upload arrows -> TestingBot -> an Android emulator and an iPhone simulator -> two green results -> a dashboard with two videos): "And those simulators are the key. A real iPhone needs a signed app, which we don't have. A simulator doesn't. So TestingBot can take the two builds that are already in our apps folder, upload them, and run the smoke tests on a cloud Android emulator and a cloud iPhone simulator. No Mac, and no signing."

4 (whiteboard: a checklist; 'sign up for a trial', 'copy key and secret', 'put them in .env', 'MW_TARGET=testingbot'): "What you need: a TestingBot account, a key and a secret from your account page, and our dot env file. That's it. The driver's already installed in this repo. Let me show you the code that uses it."
