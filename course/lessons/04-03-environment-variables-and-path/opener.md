# 4.3 Environment variables and PATH (opener, about 85 s)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (intro: the title over a PowerShell window that says "'adb' is not recognized"): "Android Studio is installed, the SDK is on your disk. So you open PowerShell, type A-D-B, and Windows says: not recognised. Let's fix that properly."

2 (whiteboard story: a phone directory on a desk listing 'node', 'npm', 'java'; someone searches it for 'adb' and finds nothing, even though a box labelled 'adb' sits in a folder across the room): "Here's what's going on. When you type a command, Windows doesn't search your whole disk. It looks through a short list of folders, called PATH. A-D-B is installed, but its folder isn't on that list. So as far as PowerShell is concerned, it doesn't exist."

3 (board metaphor: a building's lobby directory board; a worker adds two new lines, 'platform-tools: adb' and 'emulator', and a signpost outside reads 'ANDROID_HOME'): "Think of the directory board in a building's lobby. If a new office isn't on the board, visitors can't find it. So we add two lines to the board: platform-tools, where A-D-B lives, and emulator. And we put up one signpost, ANDROID HOME, so other programs, like Mobilewright's doctor, know where the whole SDK is."

4 (isometric diorama that builds: a Windows user's settings as a filing cabinet; three cards slide in: 'ANDROID_HOME', 'Path + platform-tools + emulator', 'JAVA_HOME'; then an old PowerShell window stays grey while a new window lights up with the cards inside it): "We'll save three things for your user: ANDROID HOME, the two PATH entries, and JAVA HOME. And here's the catch that trips everybody up. A PowerShell window reads these values once, when it opens. Windows that were already open never see the change. So after this, you close every PowerShell window, and open a fresh one."

5 (whiteboard: a PowerShell window with a script file next to it): "Let me show you this in PowerShell."
