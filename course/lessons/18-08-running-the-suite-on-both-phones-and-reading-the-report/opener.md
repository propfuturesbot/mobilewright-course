# 18.8 Running the suite on both phones and reading the report

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, chart_moves, board_steps_timeline]

1 (whiteboard story: a release-day morning; a team gathered around a laptop showing a long list of green ticks with one red cross near the bottom; someone says "just run it again"; someone else reaches for the retry button): "Release day. You run the whole suite, and it's green, except one red line near the bottom. And someone says what someone always says: just run it again. Sometimes that's fine. Often, it's how a real bug ships."

2 (dashboard: two big numbers fill in, "iPhone: 31 tests" and "Android: 31 tests"; below them three bars grow: "passed", "skipped (fixme, with a reason)", "failed"; a small label "@smoke: 6 per phone, every pull request" and "everything: nightly"): "So in this lecture, we run it all. First the six smoke tests on both phones, the ones every pull request runs. Then all thirty-one, on both phones, the way the nightly run does. And we'll read the numbers properly, because skipped is not the same as passed."

3 (whiteboard: the HTML report open in a browser; a list of tests with green ticks and a grey "skipped" label on some Android rows; one test expanded into named steps such as "Start signed in (deep link)"): "After the run, there's the report. Every test, on both phones, how long each one took, and the steps inside each test, with the names our flows gave them. And when something fails, the report is where the evidence lives: the error, a screenshot, and the view tree."

4 (steps timeline: five steps appear along a line: "1. Read the whole error", "2. Screenshot and view tree", "3. Run it alone, 5 times, retries off", "4. App, test, or machine?", "5. Fix the cause, write it down"): "Then the important part: what to do the day something goes red. Read the whole error. Look at the screenshot and the view tree. Run that one test alone, five times. Decide whether it's the app, the test, or the machine. And fix the cause, not the symptom. I've put the commands in one small file. Let's open it."
