# 26.5 The coverage map

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, chart_moves]

1 (whiteboard story: a team lead at the new joiner's desk asking "is the cart tested?"; the new joiner opens the tests folder, sees a file called order.spec.ts and says "yes?", with a big question mark over their head): "Wednesday. Your lead stops by and asks: is clearing the cart tested? And you look at the tests folder, see a file called order dot spec, and say: yes, probably? That's not an answer you want to give twice."

2 (board metaphor: a fire-safety plan of an office floor; rooms with a smoke detector have a green tick, two rooms have none and are shaded red): "Think of a fire-safety plan for an office. It shows every room, and which rooms have a smoke detector. The rooms with a detector aren't the interesting part. The rooms without one are. A coverage map works the same way. It's really a map of the gaps."

3 (dashboard that builds: a table with features down the side, columns "tests", "@smoke", "platforms"; then a second panel slides in, "scenarios with no test", listing IDs like "ORD-007"): "So the map has two halves. First, what's there: each feature, its test file, how many tests, the tags, and which phones they run on. Then, what's missing: scenarios in the catalog with no test, features with no smoke test, anything skipped on one platform."

4 (whiteboard: an agent holding a list printed by a command, with a stamp "from --list, not guessed"): "And one rule for the agent. Don't count tests by reading files. Ask the runner itself, with npx mobilewright test dash dash list. It lists every test without running a single one. Here's the session."
