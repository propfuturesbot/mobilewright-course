# 3.4 Java, the Android SDK and your first emulator (opener, about 95 s)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (intro: the title over an Android emulator window on a Mac): "Now the other phone. Android takes a few more pieces than the iPhone did, so let's understand them before we type anything."

2 (whiteboard story: someone types 'adb devices' in a terminal and gets 'command not found'; they look confused, the tool is clearly installed in a folder nearby): "Here's the most common Android setup problem I see. Someone installs everything, opens a terminal, types A-D-B, and gets: command not found. The tool is on their disk. The terminal just doesn't know where."

3 (board metaphor: a workshop toolbox; a signpost outside the workshop reads 'ANDROID_HOME', and a map on the wall labelled 'PATH' has pins for the drawers 'platform-tools' and 'emulator'): "Think of the Android SDK as a toolbox in a workshop. ANDROID HOME is the signpost to the workshop, so other programs can find it. And PATH is the map your terminal reads when you type a command. Put the toolbox's drawers on that map, and A-D-B and emulator just work, in every new terminal."

4 (isometric diorama that builds: Java 17 as the power supply; on it the SDK toolbox; out of the toolbox come 'platform-tools (adb)', 'emulator', 'system image: Android 16, API 36'; finally a Pixel 8 phone stands up, labelled 'Pixel_8_API_36'): "So the build goes like this. Java seventeen powers the SDK's tools. The SDK gives us A-D-B and the emulator. We download a system image, which is Android itself, version sixteen, also called API thirty-six. And from that image we create a virtual Pixel eight, and boot it."

5 (whiteboard: a terminal with a blinking cursor): "Let's build it, layer by layer, in the terminal."
