# 4.1 What works on Windows and what does not

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, board_comparison, diagram_moves, info_cards]

1 (whiteboard story: a tester at a Windows laptop watching the lecture 1.1 video of two phones side by side, then looking down at their own screen, which has only an Android emulator on it): "Welcome to section four. This one is for everyone on Windows. And I want to start with an honest answer to the question you're probably asking. Can I do this whole course on a Windows machine? Yes, you can. But not in quite the same way as on a Mac, and it's better to know exactly why before you install anything."

2 (board comparison, a two-column table: 'Mac' with Android: 'on your machine' and iOS: 'on your machine'; 'Windows 11' with Android: 'on your machine' and iOS: 'on a cloud device'): "Here's the whole picture in one table. On a Mac, both phones run on your machine: the Android emulator and the iPhone simulator. On Windows eleven, Android runs on your machine just the same. But the iPhone runs somewhere else, on a cloud device."

3 (whiteboard: an iPhone simulator inside a box labelled 'Xcode', and that box sitting inside a bigger box labelled 'macOS'; a Windows logo outside, with a small padlock on the macOS box): "Why? Because the iPhone simulator comes inside Xcode, and Xcode only runs on macOS. That's Apple's rule, not Mobilewright's. No tool can change it. So no Windows tool can run an iPhone simulator locally, and Mobilewright is no exception."

4 (board metaphor: a family car parked outside a house, used for daily trips; and a rental van, picked up only on moving day): "So here's how I'd think about it. You own a car for your daily trips, and you rent a van on the day you need one. Android is the car. It's on your machine, it's free, and you use it every day. The cloud iPhone is the van. You rent it when you need to run the iOS half."

5 (MotionCraft diagram that builds: one test file in the middle; an arrow left to 'Android emulator, this PC'; an arrow right through a cloud to 'iPhone, cloud provider'; under both, the same green tick): "And here's the good news. The test file doesn't change. Not one line. The same test runs on your local Android emulator, and on a cloud iPhone. The only thing that changes is where the phones are, and that's one setting, which you'll see in lecture four point six."

6 (whiteboard: a terminal on Windows with 'npx mobilewright test' typed, the same as a Mac terminal next to it, with an equals sign between them): "Everything else is the same as well. The config, the tests, and every N P X mobilewright command you type. A few small things differ in PowerShell, like how you set a variable, and we'll put those side by side at the end of this section."

7 (whiteboard: a red error box reading 'Unsupported platform: win32-x64', with an arrow to a fix box: 'use the project's Mobilewright: npm ci, then npx'): "One error to know about now, before you meet it. If you ever see 'Unsupported platform: win32 x64', it means an old Mobilewright is running, usually one installed globally a while ago. The fix is to use the project's own copy: run npm C-I in the project, and always start commands with N P X."

8 (board steps timeline: 4.2 Node, Java, Android Studio -> 4.3 environment variables -> 4.4 hardware acceleration -> 4.5 first Android test -> 4.6 a cloud iPhone -> 4.7 PowerShell and Mac side by side): "Here's the plan. First, Node, Java and Android Studio, installed from PowerShell. Then the environment variables that tell your tools where things are. Then hardware acceleration, so the emulator is fast. Then your first Android test. Then the same test on a cloud iPhone. And finally, the few commands that differ from a Mac."

9 (whiteboard note pinned to a monitor: 'Verify on device'): "One honest note. The Windows terminal output and Android screens in this section are recorded on a real Windows machine, and the cloud provider path needs an account. Cloud phones cost money once a trial ends, so always check the provider's current prices first."

10 (sticky notes titled 'Remember', three notes): "So let's remember this. On Windows, Android runs on your machine, and iOS runs on a cloud device, because the iPhone simulator needs macOS. The tests themselves don't change at all. And 'Unsupported platform' means an old Mobilewright: use the project's copy with N P X."

11 (whiteboard: a PowerShell window with a blinking cursor, and the word 'winget' about to be typed): "So let's get the car on the road. In the next lecture, we install Node, Java and Android Studio, with three commands in PowerShell."
