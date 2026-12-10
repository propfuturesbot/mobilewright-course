# 29.5 iOS smoke tests on a macOS runner

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a row of identical Linux servers with a 'cheap' price tag; one Apple Mac mini at the end with a much bigger price tag and the label 'iPhone simulators live here'): "The Android half was cheap. Any Linux machine will do. The iPhone half is different. An iPhone simulator only runs on macOS. That's Apple's rule, not Mobilewright's and not GitHub's. So this job has to run on a Mac, and on GitHub, Mac minutes cost about ten times as much."

2 (whiteboard metaphor: a hotel room on check-in day; the room is already made up with a TV in it, the guest just switches it on): "Here's the good news. A GitHub Mac comes like a hotel room. Xcode is already installed, and so are a set of iPhone simulators. We don't create a phone, like we did on Android. We just pick one that's already there, and switch it on."

3 (diagram that builds: 'xcrun simctl list devices available' -> a list of simulators: iPad, iPhone 16, iPhone 17 Pro -> 'only names starting with iPhone' -> 'the last one' -> its UDID -> 'simctl boot' -> 'bootstatus -b: wait until it has finished booting' -> 'npx mobilewright test --project=ios --grep @smoke'): "So the job does three things. It asks the Mac for every available simulator, keeps only the ones whose name starts with iPhone, and takes the last one in that list. It boots it. And then it waits until the simulator has really finished booting. Only then does it run our smoke tests, on the iOS project. Let's see those lines."
