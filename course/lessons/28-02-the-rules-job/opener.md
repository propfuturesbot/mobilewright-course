# 28.2 The rules job

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, diagram_moves, board_narrative_scene]

1 (board metaphor: airport security before the gates; a quick bag scan happens first, long before anyone boards an expensive plane): "At an airport, the bag scan happens first, before you get anywhere near a plane. It's quick, it's cheap, and it catches most problems. Nobody fuels a jet to find out you've packed a bottle of water."

2 (diagram that builds: a pull request -> "rules" box with three small lights "typecheck", "framework rules", "lesson format" -> only then two boxes "android-smoke" and "ios-smoke" each with a phone icon): "The rules job is that bag scan. It's the first job in the pull request workflow. It runs N P M run check, the same command you've been running locally since section 19. No phone. And the two smoke jobs wait for it."

3 (whiteboard: two stopwatches; next to "rules" it reads about 1 minute; next to two phone icons, "android-smoke" and "ios-smoke", it reads many minutes, with a small price tag on the macOS one marked "about 10x"): "And the numbers make the case. The rules job needs no phone, so it's done in about a minute. Booting an emulator and a simulator, and running tests on them, takes many minutes, and the Mac minutes cost about ten times as much as Linux ones. So a mistake the rules job can catch should never get as far as a phone."

4 (whiteboard: the test from 27.3, with its tag line crossed out, about to go through the scanner): "So here's the plan. First we read the job, line by line. Then we'll take the test we wrote in section 27, delete its tag, and watch the rules job refuse it. Let's open the workflow."
