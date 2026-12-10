# 15.4 The five most common errors

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_metaphor, info_cards, board_steps_timeline]

1 (whiteboard story: a wall of red test results in a CI dashboard; a tester reading only the first word of each, "Error", "Error", "Error", and shrugging): "We now have three tools: the error message, the view tree, and the debug logs. And here's the good news. Most failures you'll ever see are one of the same five errors. Once you can recognise them on sight, most red tests take minutes to fix, not afternoons. The trick is reading past the word error, to the part that tells you which one it is."

2 (board metaphor: a car dashboard with five warning lights: a fuel pump, a key, a question mark, a padlock, a clock; a driver's manual open beside it showing what each light means): "Think of the warning lights on a car dashboard. You don't panic at every light. You learn what each one means. Fuel means fill up. The engine light means something else. Five lights, five different fixes. And the worst thing you can do is put tape over the light."

3 (info cards, five cards appearing one by one: "No device: the phone isn't there", "Wrong bundle ID: the app isn't there", "No matching element: nothing matched", "Not enabled: found, but switched off", "Timed out: what was it waiting for?"): "Here are our five lights. No device, so the phone isn't there. Wrong bundle ID, so the app isn't there. No matching element, so nothing on screen matched your locator. Not enabled, so it was found, but switched off. And timed out, which really means: something never happened, so what was it waiting for?"

4 (steps timeline, two groups on one line: the first two cards under a label "before your code runs: the setup", the last three under "inside your code: the test"): "And notice they fall into two groups. The first two happen before a single line of your test runs. They're about the setup, not the test. The last three happen inside your test. Knowing which group you're in already halves the search. So let's break a test five ways, and read each light."
