# 27.4 Run what CI runs, before you push

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_steps_timeline]

1 (whiteboard story: the new joiner pushes a branch and goes to lunch; on the big screen, CI turns red in front of the whole team; a colleague raises an eyebrow): "Your test passes, three times on both phones. So you push, and go to lunch. And while you're away, CI goes red on the team's screen. Not because of your test. Because of something you could've caught in a minute on your own machine."

2 (board metaphor: a student checking their exam with the answer key's marking scheme before handing it in): "Think of handing in an exam. If you knew exactly how it would be marked, you'd check your answers against that marking scheme first. With CI, you do know. The workflow file is the marking scheme. It's right there in the repo."

3 (steps timeline, three steps in order: "npm run check: types and rules, no phone", "npm run test:smoke: what every pull request runs, both phones", "/review-test: a second reader"): "So, three steps, in the same order CI uses. First, N P M run check: types and rules, a few seconds, no phone. Then the smoke tests on both phones, because that's what every pull request runs. And last, the review skill on your own change, as a second reader."

4 (whiteboard: a small script file called before-push.sh with three numbered lines): "I'll keep the three commands in a tiny script, so I never have to remember them. Let's write it, and run each one."
