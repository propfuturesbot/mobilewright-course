# 30.1 Why cloud devices

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene, info_cards]

1 (intro: the title card, then a whiteboard of a laptop with one emulator and one simulator on it, both green): "Welcome to section 30. So far, every phone in this course has lived on my laptop: one iPhone simulator, one Android emulator. And honestly, for writing tests, that's the best place for them. They're fast, they're free, and you can watch them. But at some point, someone at work asks a question that your laptop can't answer."

2 (whiteboard story: a support ticket on a desk that says 'checkout button missing on Galaxy, Android 13'; the tester looks at their single Pixel emulator and shrugs): "Here's the kind of question I mean. A customer writes in: the checkout button is missing on their Samsung, on an older Android. You've got one emulator, it's a Pixel, it's the newest Android, and the test is green on it. So, is the bug real? From your desk, you simply can't tell."

3 (whiteboard metaphor: a SIM card sliding out of a phone and a different SIM card sliding in; the phone and the test file stay the same): "This is where cloud devices come in. And here's the picture for this whole section. Think of changing the SIM card, not the phone. Your tests stay exactly the same. The only thing that changes is where the phones are. Today they're on your desk. Tomorrow they're in a data centre."

4 (isometric diorama: a data centre floor with racks of real phones, each in a cradle with a camera above it; a laptop at the edge sends commands over the internet): "So what is a device cloud, really? It's a company with a building full of phones. Real ones, in racks, plus simulators and emulators running on their servers. Your test runs on your laptop or in CI, and every tap and every check travels over the internet to one of those phones. The phone does the work, and the result comes back."

5 (info cards appearing one by one: 'Real hardware', 'Many models', 'No Mac needed', 'Many phones at once'): "Now, why would you pay for that? Four reasons. Real hardware: a real phone has a real camera, real memory pressure, a real chip, and some bugs only show up there. Many models: that Samsung from the ticket is probably sitting in a rack somewhere. No Mac needed: if you're on Windows or Linux, a cloud iPhone is how you run the iOS half, like we did in section 4. And many phones at once: ten phones finish a long suite a lot faster than one."

6 (board comparison: left 'on your desk' with ticks for 'fast', 'free', 'you can watch it'; right 'in the cloud' with ticks for 'real devices', 'many models', 'parallel', and a small clock and a coin): "But let's be fair about the trade-off. Cloud phones are slower to answer, because every command crosses the internet. They cost money. And you can't just glance at them, you watch a video afterwards. So most teams do both. Write and debug on your desk, and run the big suites, and the device checks, in the cloud."

7 (diagram that builds: MW_TARGET in the middle; arrows out to 'local', 'testingbot', 'mobilenext', 'saucelabs', and two greyed-out boxes 'browserstack' and 'testmu'): "In this repo, that switch is one environment variable, M W underscore target. Local is the default. Then there's TestingBot, Mobile Next and Sauce Labs, which all work with Mobilewright 1.0.1 today. And two more, BrowserStack and TestMu AI, whose drivers can't be installed with this version yet. We'll be honest about each one."

8 (whiteboard: an iPhone with a padlock and a certificate, next to a simulator build with no padlock): "And here's one catch I'll tell you about right now, so it doesn't surprise you later. A real iPhone only installs an app that's been signed. The course can't ship a signed app. So on real-device clouds, our iOS half needs extra work, and we'll spend a whole lecture on why, and what you can still run."

9 (sticky notes, a Remember board with three notes): "So, to remember from this one. A device cloud is a building full of phones you reach over the internet. You use it for real hardware, more models, iOS without a Mac, and many phones at once. And the price is speed and money, so write tests on your desk and run the big suites in the cloud."

10 (whiteboard: an arrow from the SIM card picture to a code editor showing a single line, MW_TARGET=testingbot): "In the next lecture, we open the one file that makes all of this work: targets dot T S, and the one setting that changes. M W underscore target."
