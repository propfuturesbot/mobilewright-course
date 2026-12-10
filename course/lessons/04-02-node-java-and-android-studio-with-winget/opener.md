# 4.2 Node, Java and Android Studio with winget (opener, about 80 s)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (intro: the title over a PowerShell window on Windows 11): "Time to install. And on Windows, we can do most of it without opening a single web page."

2 (whiteboard story: a browser with ten tabs open, each a download page; installers named setup(1).exe, setup(2).exe piling up in a Downloads folder; a person clicking Next, Next, Next): "You know the usual way. Search for each tool, find the right download page, pick the right file, then click Next, Next, Next through every installer. Do that for three tools and it's easy to grab the wrong version, or the wrong installer."

3 (board metaphor: an app store on a phone; a finger taps 'Install' on three apps, all in the same place): "Windows has an answer to that, and it works like the app store on your phone. It's called winget, the Windows Package Manager, and it's built into Windows eleven. You ask for a package by its ID, and it downloads and installs the right one for you."

4 (MotionCraft diagram that builds: 'winget install' fans out to three boxes: 'OpenJS.NodeJS.LTS' -> 'node, npm'; 'Microsoft.OpenJDK.17' -> 'java'; 'Google.AndroidStudio' -> 'Android SDK, emulator'; then 'new PowerShell window' -> 'checks'): "Three installs. Node, which brings npm. Java seventeen, Microsoft's build of OpenJDK. And Android Studio, which brings the Android SDK and the emulator. Then one rule we'll meet again and again in this section: open a new PowerShell window before you check anything."

5 (whiteboard: a PowerShell prompt, cursor blinking): "Let me show you this in PowerShell."
