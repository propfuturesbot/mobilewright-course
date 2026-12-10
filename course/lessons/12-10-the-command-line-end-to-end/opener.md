# 12.10 The command line, end to end (opener)

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, chain_reveal]

1 (whiteboard story: a CI pipeline drawn as a row of boxes, "smoke", "build", "deploy"; the smoke box shows a red cross in its log, but its status light is green, and the deploy box goes ahead; a broken phone icon at the end of the line): "We've picked up a lot of flags in this section: grep, workers, retries, forbid only. Here's why the last piece matters. I once saw a pipeline where the tests failed, the log was full of red, and the step still went green, and the release shipped. The script around the tests had swallowed the exit code. CI doesn't read your log. It reads one number."

2 (board metaphor: a TV remote with labelled buttons, "channel" (project), "search" (grep), "repeat" (repeat-each), "stop" (-x); at the top, a small light labelled "0 = all good, 1 = something failed"): "Back in section 6, we called the test command a TV remote. Now we've got the whole remote. Buttons for what to run, which phone, what to do with flaky tests, when to stop and how fast to go. And a little light on top, the exit code, that tells CI whether to carry on."

3 (chain reveal left to right: "what runs" -> "which phone" -> "look first (--list)" -> "flaky" -> "stop early / time / speed" -> "CI" -> big circle "exit code: 0, 1 or 130"): "So in this lecture, we put every flag you'll actually use into one file, a cheat sheet you can keep, grouped by the question it answers. Then we run the useful ones and read the exit codes."

4 (spotlight: a terminal with three lines, "echo $?" after each run, printing "0", "1" and "130", each with a small label: "passed", "failed", "interrupted"): "And the exit code is just three numbers. Zero for passed, one for failed, and one hundred and thirty if someone pressed control C. We'll print it after every run with echo dollar question mark, so you can see exactly what CI sees. Let me show you this in code."
