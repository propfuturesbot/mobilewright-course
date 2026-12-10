# 12.5 Retries and what "flaky" means in the report (opener)

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison]

1 (whiteboard story: a CI dashboard at 2 a.m. with one red test; a developer clicks "re-run", it goes green, and he shrugs and merges; underneath, a calendar where the same test goes red again every few days): "We finished the last lecture with a question. A test fails, you run it again, and it passes. What do you do? Most people shrug, re-run, and merge. And then the same test goes red again on Thursday, and again next week. Somewhere in there is a real problem, in the test or in the app, and nobody's looking at it."

2 (board metaphor: a car that only starts on the second turn of the key; the driver turns the key, nothing, turns again, engine starts; a mechanic writes "starts on 2nd try" on a clipboard with a yellow warning sticker): "Think of a car that only starts on the second turn of the key. It gets you to work, so it's fine, right? Except one morning it won't start on the third try either. A good mechanic doesn't write 'works'. He writes 'starts on the second try', and he goes looking for why."

3 (board comparison, three columns that fill in: "passed" with a green tick, "first try"; "flaky" with a yellow triangle, "failed, then passed on a retry"; "failed" with a red cross, "failed every try"): "That's exactly what a retry does in Mobilewright. With retries on, a failed test runs again. If it passes the second time, the report doesn't call it passed. It calls it flaky. So you get three results, not two. Passed means it worked first time. Failed means it failed every time. And flaky means it failed, then passed. Flaky isn't a success. It's a warning."

4 (spotlight on a config line: retries: env.ci ? 1 : 0, with an arrow to "CI: one retry" and another to "your laptop: none"; then a flag chip "--fail-on-flaky-tests"): "In this repo, retries are on in CI only. One retry, so a broken test and a flaky test look different. On your laptop, zero, because there you want to see the first failure. And if your team wants flaky to block a merge, there's a flag for that. To see all of this, we need a flaky test. So I've built a fake one, on purpose. Let me show you this in code."
