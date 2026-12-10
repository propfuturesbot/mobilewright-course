# 4.4 Emulator hardware acceleration (opener, about 90 s)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (intro: the title over an Android emulator window with a loading spinner): "Before we create the emulator on Windows, there's one switch to check. Without it, the emulator is painfully slow, or it won't start at all."

2 (whiteboard story: a tester waits for an emulator that has shown the boot animation for ten minutes; a test times out; the tester blames the test): "Here's how this usually shows up. The emulator takes ten minutes to boot. Or tests time out for no clear reason. People blame the tests, or Mobilewright. But the real problem is underneath: the emulator is running without help from the processor."

3 (board metaphor: a translator reading a book line by line to someone, slowly; next to it, the same reader reading the book directly, fast): "Think of it like reading a book through a translator, one sentence at a time. It works, but it's slow. Now give the reader a book in their own language, and they fly through it. Hardware acceleration lets the virtual phone use your computer's processor directly, instead of translating every instruction."

4 (MotionCraft diagram that builds: 'BIOS: virtualization on' -> 'Windows Hypervisor Platform on' -> 'restart' -> 'emulator -accel-check: WHPX usable' -> a fast emulator): "On Windows, that help comes from something called the Windows Hypervisor Platform. Google recommends it for the Android emulator. It needs virtualization turned on in your computer's BIOS, which it often already is. We switch the feature on, restart, and then ask the emulator to confirm it can use it."

5 (whiteboard: PowerShell with a shield icon labelled 'Administrator'): "This part needs an administrator PowerShell. Let me show you this in the terminal."
