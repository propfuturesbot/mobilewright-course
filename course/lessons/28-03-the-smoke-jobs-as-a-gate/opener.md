# 28.3 The smoke jobs as a gate

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, diagram_moves, board_comparison]

1 (board metaphor: a restaurant kitchen before opening; the chef tastes one spoonful from each pot, not every dish on the menu): "Before a restaurant opens, the chef doesn't cook every dish on the menu. They taste one spoonful from each pot. If the soup is off, you'll know in a second. That's a smoke test: a small taste of every important feature."

2 (diagram that builds: "rules" passes with a green tick -> two boxes appear side by side, "android-smoke: ubuntu, emulator" and "ios-smoke: macOS, simulator", each running "@smoke" -> both green -> "merge allowed"): "Once the rules job passes, two jobs start side by side. Android smoke on a Linux machine with an emulator. iOS smoke on a Mac with a simulator. Each one runs every test tagged smoke. In this repo, that's six tests."

3 (info cards: "@smoke: if this fails, the app is broken for everyone", "keep it to about ten tests", "everything else: @regression, at night"): "Which tests get the smoke tag is a decision, not an accident. Our best practices doc puts it simply: smoke means if this fails, the app is broken for everyone. And keep it to about ten tests. Everything else is regression, and runs at night. A smoke set that keeps growing turns every pull request into a long wait."

4 (board comparison: left, a test result "failed, then passed on retry" labelled "flaky", shown in yellow; right, "failed twice" labelled "broken", shown in red): "And two settings change how they behave in CI. One retry, so a test that fails once and then passes is labelled flaky, not broken. You can see the difference. And forbid only, so a test dot only can't sneak through. We'll read the jobs, run the same command on Android, and then try to sneak a test dot only past both guards."
