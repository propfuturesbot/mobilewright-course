# 12.8 skip, only, fixme and forbidOnly (opener)

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, info_cards]

1 (whiteboard story: a developer at 6 p.m. adds ".only" to one test to debug it, fixes the bug, commits, goes home; next morning a CI dashboard proudly shows "1 passed" in green, while 299 other test cards lie greyed out behind it): "Last time, tags picked tests from the command line. Today, the switches you write inside the file. And a story first. A developer is debugging one test, so they add dot only to it, to run just that one. They fix the bug, commit, and go home. Next morning, CI is green. One passed. The other two hundred and ninety-nine tests never ran, and nobody noticed for a week."

2 (board metaphor: a row of light switches on a wall, labelled "skip", "fixme", "only"; next to them a building inspector's red tag on the "only" switch: "not allowed in the finished building"): "These switches are like the light switches on a building site. Useful while you work. Skip turns a test off for a reason, like a platform that can't do it. Fixme turns it off because it's known to be broken. Only turns everything else off. And forbid only is the inspector, who refuses to sign off the building while that last switch is still on."

3 (info cards, four in a row, each with a one-line rule: "skip(condition, reason): not for this platform", "fixme: known broken, still visible in the report", "only: your laptop, never a commit", "forbidOnly: CI fails if an only is left in"): "So, four cards. Skip, with a condition and a reason. Fixme, for known broken tests, which still show up in the report so they're not forgotten. Only, for your own laptop, never for a commit. And forbid only, which fails CI if an only slips through."

4 (spotlight: the CI dashboard from the story again, now with a red "forbid-only" stamp across it and the message "item focused with .only is not allowed"; the 299 grey cards light up again): "Back to our story. With forbid only switched on in CI, that commit would never have gone green. The run would have stopped with one clear line, naming the test with only on it. We'll write all three switches, then trip that stop on purpose. Let me show you this in code."
