# 31.1 The built-in reporters

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, diagram_moves, board_narrative_scene]

1 (whiteboard title scene: "Section 31" over a car dashboard with six dials; behind the dashboard, a messy engine full of wires): "Welcome to section 31. Picture the dashboard in your car. The engine has a thousand measurements going on in there. But the dashboard shows you six. Speed, fuel, temperature, a couple of warning lights. Just enough to tell you whether to keep driving, or pull over."

2 (whiteboard story: a test run finishes; three people look at it: a tester at a terminal, a developer opening a web page, a CI dashboard reading a file): "A test run is the same. It produces a lot of detail. And different people need different slices of it. You want to watch it happen in the terminal. A developer wants to open one failed test and see exactly what went wrong. And CI wants a file it can read without a human."

3 (MotionCraft diagram that builds: one box 'one test run' on the left; four arrows fan out to 'list: the terminal', 'html: mobilewright-report/', 'junit: test-results/junit.xml', and a dimmed 'blob: blob-report/ (sharded CI only)'): "So one run writes several reports at once. List, for the terminal. HTML, for one failed test. JUnit XML, for machines. And in sharded CI jobs, a fourth one, called blob, takes over, so the shards can be merged later."

4 (whiteboard: a hand points at the 'junit' arrow; small logos-free boxes labelled 'CI', 'Datadog', 'Allure' line up to read it): "And here's the thing. Most of this section builds on that JUnit file and its friends. Allure, Datadog, the AI triage in the next section. They all start from what this one config writes on every run. So let's open the config and read it."
