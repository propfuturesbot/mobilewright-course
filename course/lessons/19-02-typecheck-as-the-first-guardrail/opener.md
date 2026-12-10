# 19.2 Typecheck as the first guardrail

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a developer renames a method in one file, pushes, and goes for coffee; meanwhile a CI pipeline boots an iPhone simulator and an Android emulator, runs for twelve minutes, and three tests go red one by one with "is not a function"): "Someone renames a method in a screen object. It's a good rename, a clearer name. They push, and go for coffee. Twelve minutes later, CI has booted two phones, run the suite, and three tests have gone red, one at a time, each with a vague message. Twelve minutes, two phones, to find out something we could've known in one second."

2 (board metaphor: a building inspector checking a blueprint at a desk, red pen in hand, finding a door that leads nowhere, before any bricks are laid; in the background, a half-built house with a door opening onto a wall): "TypeScript is the building inspector who checks the blueprint before a single brick is laid. A door that opens onto a wall is cheap to fix on paper. It's expensive once the house is built. Our phones are the house. The typecheck is the blueprint."

3 (whiteboard: three arrows from three files, "auth.flow.ts", "login.spec.ts line 11", "login.spec.ts line 18", all pointing at one method "signIn" in login.screen.ts; a pencil renames the method, and all three arrows turn red): "Here's the case we'll try. Our login screen has a method called sign in, and three places in the code call it: a flow, and two tests. Rename the method in one place, and the other three are instantly wrong. The only question is who tells you, and how fast."

4 (labelled diagram that builds: "npm run typecheck" -> "tsc --noEmit -p ." -> reads "tsconfig.json include: src, tests, course/lessons" -> three result boxes: "no output = all good", "file(line,col): error TS…", "< 1 second, no phones"): "The command is N P M run typecheck. It runs T S C, the TypeScript compiler, over every file in the project. It doesn't build anything. It just checks that every call, every property and every type fits together. Let's break something and see."
