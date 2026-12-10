# 31.7 What to measure

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, info_cards, chart_moves, board_comparison]

1 (whiteboard metaphor: the car dashboard from 31.1 again, but now with forty dials crammed onto it, and a confused driver): "We started this section with a car dashboard. Six dials. Now imagine someone adds forty more. Oil viscosity, tyre temperature, the angle of every wheel. You'd stop looking at all of them. Reports work the same way. Once you can measure anything, the hard part is choosing what to watch."

2 (info cards, four cards appear one by one: 'pass rate', 'flaky rate', 'run time', 'time to fix'): "So here are the four numbers I'd put on the dashboard. Pass rate. Flaky rate. Run time. And time to fix. Let's take them one at a time, because each one has a trap in it."

3 (chart that builds: a pass-rate line sitting at 98 percent; underneath, a small grey note: 'of which tests?'): "Pass rate first. The share of tests that passed. It sounds like the obvious number, and it's the easiest one to fool yourself with. Ninety-eight percent, of what? If somebody marks the three hardest tests as fixme, the pass rate goes up, and the app got no better. So always read the pass rate next to how many tests actually ran."

4 (whiteboard: one test with a result row 'fail, then pass on retry', and a red stamp 'flaky'): "Next, the flaky rate. A flaky test is one that fails, and then passes when you run it again, with nothing changed. In CI, our config retries a failed test once. So a test that fails and then passes on retry is reported as flaky, not as passed. Watch this number more than any other. It's the first sign of a suite that people will stop trusting."

5 (board comparison: left 'a red build people read'; right 'a red build people ignore', with 'flaky' arrows pushing the left into the right): "Here's why. If the suite goes red now and then for no reason, people learn that red means nothing. They click re-run. And the day it's red because of a real bug, they click re-run on that too. A flaky test costs much more than the minutes it wastes."

6 (chart that builds: run time per test, a few long bars sticking out at the top): "Third, run time. Not just the total. The slowest tests. Mobile tests are slow by nature, booting apps and waiting for screens, so a test that slowly doubles its time is easy to miss. If you have Datadog from lecture 31.5, it'll show you the slowest tests. Without it, the HTML report lists every test's time."

7 (whiteboard timeline: 'went red' at the left, 'green again' at the right, a bracket labelled 'time to fix'): "And fourth, time to fix. From the moment main goes red, to the moment it's green again. This one isn't really about the tests. It's about the team. A suite that's red for three days has stopped protecting anybody, whatever its pass rate says."

8 (info cards, three cards with a warning sign: 'number of tests', 'code coverage of the app', 'pass rate alone'): "And a few numbers that mislead. The number of tests. More tests is not more safety, and a hundred copies of the sign-in test don't help. Pass rate on its own, as we just saw. And any number that someone is rewarded for. Once a number becomes a target, people find ways to move it without moving the quality."

9 (sticky notes titled 'Remember', three notes): "So, to remember. One run can write several reports, and you choose what to put on the dashboard. Watch the flaky rate first: it's the early warning that people are about to stop trusting the suite. And read every number next to the one that keeps it honest: the pass rate next to how many tests ran, the total time next to the slowest tests."

10 (whiteboard: a triage nurse at a desk, a queue of failed tests waiting; the heading 'Section 32: AI failure triage in CI'): "That's the end of section 31. When a run does fail, someone has to read the evidence and decide what went wrong. In the next section, we give that first look to an AI agent, and see what it gets right, and what it doesn't."
