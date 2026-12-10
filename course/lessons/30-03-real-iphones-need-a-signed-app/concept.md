# 30.3 Real iPhones need a signed app

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, diagram_moves, board_comparison, info_cards]

1 (whiteboard: a cloud provider dashboard with an Android row that's green and an iPhone row that says 'skipped: no app'): "In the last lecture, we saw M W underscore target pick where the phones are. And I mentioned that on real-device clouds, our config quietly leaves the iPhone out. That isn't a bug in our config. It's on purpose, and this lecture is about why. Because sooner or later, someone on your team will ask: why don't our iOS tests run on the real iPhones we're paying for?"

2 (whiteboard metaphor: a nightclub door with a bouncer checking a stamp on each wrist; one wrist has the Apple stamp, the other doesn't and is turned away): "Think of a real iPhone as a club with a strict bouncer. Every app has to show a stamp at the door, a signature from Apple's developer program. No stamp, no entry. It doesn't matter how good the app is. The phone just refuses to install it."

3 (diagram that builds: 'demo-app source' -> two builds; 'BrewStop-sim.zip: simulator build, no signature' and 'BrewStop.ipa: device build, signed with a certificate + profile'; the second box is dashed and labelled 'not in apps/'): "Now look at what's in our apps folder. There's the Android app, an A P K, which any Android phone or emulator will install. And there's Brew Stop dash sim dot zip, an iPhone build for the simulator. A simulator doesn't check signatures, so that build runs fine on your Mac. What's missing is the third one: a signed I P A, the file a real iPhone wants."

4 (info cards: 'Apple developer account', 'Signing certificate', 'Provisioning profile', 'Yours, not the course's'): "So why doesn't the course just include one? Because signing needs an Apple developer account, a certificate, and a profile that belong to a person or a company. I can't hand you mine. A signed app is tied to the account that signed it, and it's not something to pass around in a public repo. So the course ships no I P A, and that's the honest answer."

5 (code card, large: IOS_IPA=path/to/BrewStop.ipa, with an arrow to targets.ts and the line 'if (env.apps.iosReal) projects.push(ios)'): "Here's what the framework does about it. There's one environment variable, I O S underscore I P A. Leave it empty, and on real-device clouds, targets dot T S only builds the Android project. Point it at a signed I P A, and the iPhone project switches on. Nothing in the tests changes. Only that one path."

6 (board comparison table building row by row: TestingBot 'Android emulator + iPhone simulator, no IPA needed'; Mobile Next 'Android real; iPhone only with IOS_IPA'; Sauce Labs 'Android real; iPhone only with IOS_IPA'; local 'both'): "So what runs, out of the box? Locally, both phones, as always. On TestingBot, both as well, because TestingBot also has iPhone simulators, and it can run the simulator build that's already in apps. On Mobile Next and Sauce Labs, which are real devices, Android runs, and the iPhone needs your own signed app."

7 (whiteboard: a tester on Windows, arrow to a cloud iPhone simulator labelled TestingBot): "And that's why TestingBot is the main walkthrough in this section. If you're on Windows, or Linux, it's the one place you can run the iOS half of the course without a Mac and without an Apple account."

8 (whiteboard: the team's real app on a release pipeline; a box 'already signed for TestFlight' feeding into 'IOS_IPA' in CI): "And at work, this is usually less of a problem than it sounds. Your company already signs its iPhone app, because it has to, to ship it. So ask the iOS team for a test build signed for the cloud you use, and set I O S underscore I P A to it. Each provider has its own notes about signing and re-signing, so check theirs."

9 (sticky notes, a Remember board with three notes): "So, three things to remember. A real iPhone only installs a signed app, and the course can't ship one. Without I O S underscore I P A, real-device clouds run Android only, and that's on purpose. And TestingBot's simulators run the iOS half with the build already in apps."

10 (whiteboard: the TestingBot logo-free generic cloud icon over two phones, an emulator and a simulator, both green): "So let's do exactly that. In the next lecture, we sign up for TestingBot and run our smoke tests on a cloud Android emulator and a cloud iPhone simulator, without changing a single test."
