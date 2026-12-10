# 31.5 Datadog

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, diagram_moves, board_narrative_scene]

1 (whiteboard story: a tester scrolling back through thirty CI runs one by one, trying to remember which test failed last Tuesday): "Here's a question your manager will ask one day. Which of our tests fail most often? And which ones are getting slower? You could open the last thirty CI runs one by one. Or you could have the answer on one page."

2 (whiteboard metaphor: a fitness tracker on a wrist, with a weekly chart of heart rate on a phone): "Think of a fitness tracker. One workout tells you little. A tracker that has seen every workout for months can tell you that your resting heart rate went up in March. Datadog's test views do that for test runs."

3 (MotionCraft diagram that builds: two smoke jobs 'android-smoke' and 'ios-smoke' each upload 'test-results/junit.xml' -> a 'datadog' job -> 'datadog-ci junit upload' with tags 'platform:android' and 'platform:ios' -> a 'Datadog' box with charts 'flaky', 'slowest', 'failures'): "The connection is simple. The JUnit file we've been writing on every run is what Datadog reads. A small job at the end of the pull request workflow uploads it, tagged by platform. And Datadog keeps every run, so it can show you trends."

4 (whiteboard: a camera icon crossed out next to the Datadog box, and an arrow pointing back to 'HTML report'): "One thing to know up front. Datadog stores results and timings. It doesn't store your screenshots or your element trees. Those stay in the HTML report. Now let's read the job."
