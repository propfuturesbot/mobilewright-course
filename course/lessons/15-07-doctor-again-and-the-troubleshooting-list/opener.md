# 15.7 doctor again, and the troubleshooting list

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, info_cards]

1 (whiteboard story: a tester reading a test file line by line with a magnifying glass for an hour; in the corner, unnoticed, the iPhone simulator is switched off, and the emulator shows a frozen screen): "Across this section, we've read errors, view trees and logs. But think back over the actual failures. A simulator that was shut down. A prompt stuck on the iPhone. Two runs fighting over one Mac. None of them were in the test code. And yet the first instinct, every time, is to go and read the test."

2 (board metaphor: a pilot doing a walk-around of a plane on the ground with a checklist: tyres, fuel, flaps; a small thought bubble: "check the plane before blaming the route"): "Remember the pilot's pre-flight checklist from section 3? A pilot doesn't redesign the route because an engine light came on. She checks the plane. Same here. When a failure smells like the machine, check the machine first. And that's exactly what doctor is for."

3 (info cards, two columns: left "doctor can see" with cards "Xcode and simulators", "Java, ANDROID_HOME, adb", "mobilecli and devices"; right "doctor can't see" with cards "a prompt stuck on the iPhone", "a frozen emulator", "two runs at once"): "But doctor has limits too. It checks what's installed and whether phones are connected. It can't see that a phone is stuck, or that two runs are fighting. Those need a second tool: a short troubleshooting list, built from real failures. So let's write both into one file you can keep."
