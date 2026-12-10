# 30.7 BrowserStack and TestMu AI: not installable today

motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a tester types 'npm i' and a wall of red text fills the terminal; they look confused): "You'd expect this section to cover BrowserStack. It's one of the biggest names in device clouds. And there's TestMu AI, which also has a Mobilewright driver. But if you try to install either of them next to Mobilewright 1.0.1 today, npm says no. This lecture is about reading that no, and knowing when it turns into a yes."

2 (whiteboard metaphor: a phone charger with a plug that says 'fits sockets up to version 0.1' next to a wall socket labelled '1.0.1'): "Think of a travel adapter. A driver package says which sockets it fits. That's its peer dependency: the versions of Mobilewright it promises to work with. If your socket isn't on the list, npm refuses, before you waste a day finding out the hard way."

3 (diagram that builds: 'mobilewright 1.0.1' in the middle; '@testingbot/mobilewright-driver: ^1.0.0' clicks in green; '@saucelabs: 1.0.1' clicks in green; '@browserstack/mobilewright: <0.1.0' bounces off red; '@testmuai/mobilewright: <0.1.0' bounces off red): "Here's how it looks today. TestingBot's driver says: version 1 is fine. Sauce's says: exactly 1.0.1. BrowserStack's and TestMu's still say: below 0.1.0. That was written for Mobilewright's early versions, and they haven't published an update yet. So let's check that ourselves, with one command, in the terminal."
