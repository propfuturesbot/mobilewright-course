# 17.3 Layer 1: src/config/targets.ts (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a team lead at a whiteboard writing "Q3: run the suite on real phones in the cloud"; then a pile of test files each sprouting "if (cloud) ... else ..." branches, and a config file covered in commented-out blocks): "Sooner or later, every team wants its tests on real phones in a cloud, not just on a laptop. And in a lot of suites, that's where the mess starts. If cloud, do this, else do that. Inside tests. Commented-out blocks in the config for each provider. And nobody's quite sure which combination works."

2 (board metaphor: one phone in a hand; a SIM card being swapped out for another; the same apps, the same home screen, a different network name at the top): "There's a line at the top of our next file that I really like. Changing the target is like changing the SIM card. Same phone, same apps, different network. You don't reinstall your apps when you change networks. And our tests shouldn't change when the phones move to a cloud."

3 (whiteboard story, two timelines: the top one, a run against a cloud provider with no key, a spinner for thirty seconds and then a vague "authentication failed" deep inside the first test; the bottom one stops after one second with "MW_TARGET=testingbot needs the TESTINGBOT_KEY environment variable"): "And when something's missing, the difference between a good config layer and a bad one is how fast it tells you. Thirty seconds, and a vague authentication error inside your first test? Or one second, and a message naming the exact variable you forgot? We want the second one, every single time."

4 (diagram that moves: "MW_TARGET" on the left feeds a box "resolveTarget()"; out come four labelled things: "driver", "projects (ios, android)", "timeouts", "workers"; they flow into "mobilewright.config.ts"; on the far right, the tests, with a label "never know where the phones are"): "So the config layer has a second file: targets dot T S. It takes one value, M W target, and turns it into everything a run needs: which driver talks to the phones, which projects to run, how long to wait, and how many phones to use at once. The config file uses that, and the tests never know where the phones are. Let me show you this in code."
