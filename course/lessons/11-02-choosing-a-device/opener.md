# 11.2 Choosing a device: opener

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a laptop with three phones attached by dotted lines: "iPhone 16, iOS 26", "iPhone 18 Pro, iOS 27", and a real iPhone on a cable; a test run arrow points at the wrong one, the real iPhone, with a small "oops"): "Last lecture, our config said one thing about the phone: platform i O S. Fine on a laptop with one simulator. But picture a teammate with three iPhones: an old simulator, a new one, and their own phone plugged in to charge. Which one does the test grab? With platform alone, you don't get a say."

2 (whiteboard metaphor: a hotel front desk; a guest says "a room, any room" and gets a broom cupboard; a second guest says "a double room, non-smoking, on a high floor" and gets exactly that): "It's like booking a hotel room. Say 'a room, please', and you get whatever's free. Say 'a double, non-smoking, high floor', and you get the room you meant, in any hotel of the chain. You don't name room four-oh-seven. You describe the room."

3 (diagram that builds: a list of devices like a table; three filters drop in one at a time from the top, "deviceType: 'simulator'", "deviceName: /iPhone/", "osVersion: '27'", and with each filter rows fade out until one row stays lit): "Mobilewright works the same way. You describe the phone, and it filters the list of devices it can see. Simulator or real. A name pattern, like 'contains iPhone'. An OS version. Each filter crosses rows off the list, until only the phones you meant are left."

4 (a fourth card off to the side, smaller: "deviceId: one exact phone (your machine only)"): "And for the times you really do want room four-oh-seven, there's a fourth option: the device's ID. We'll see why that one belongs on your machine, and not in the shared config."

5 (the lit row slides into the config file icon): "Let's add those filters to our config. Let's see it in code."
