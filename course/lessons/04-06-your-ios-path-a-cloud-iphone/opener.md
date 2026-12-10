# 4.6 Your iOS path: a cloud iPhone (opener, about 100 s)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (intro: the title over a Windows laptop connected by a dotted line to an iPhone in a cloud): "Your Android half runs on your machine. Now let's give a Windows machine an iPhone."

2 (whiteboard story: a Windows-only team is told 'the release also needs iOS tests'; someone suggests buying a Mac for every tester; a finance person faints): "Here's a real situation. A team on Windows hears: the release needs iOS tests too. Someone says: let's buy everybody a Mac. That's expensive, and for many teams it's overkill."

3 (board metaphor: a car parked at home labelled 'Android, yours'; a rental van at a depot labelled 'iPhone, rented by the hour'; a set of keys handed over the counter): "Remember the car and the van. Android is the car in your driveway. The iPhone is the van you rent when you need it. Cloud providers keep real iPhones and iPhone simulators in their data centres, and rent them out by the minute. Your test talks to one over the internet."

4 (isometric diorama that builds: your PC with a test file and a '.env' file; the .env line 'MW_TARGET=testingbot' lights up; a cable runs to a cloud with a rack of phones; one iPhone simulator in the rack lights up and shows the Brew Stop sign-in screen): "And here's the best part. Your test doesn't change. The course project reads one setting, M W target. Set it to local, and the phones are on your machine. Set it to testingbot, and the phones are in TestingBot's cloud. We use TestingBot here because it offers iPhone simulators, and our app's simulator build runs there without any Apple signing."

5 (whiteboard: a price tag on the rental van with a question mark, and a note 'check current pricing'): "Two honest notes. Cloud phones cost money once any free trial ends, so check the provider's current pricing first. And full detail on every provider comes in section thirty. Today it's just the one line. Let me show you this in code."
