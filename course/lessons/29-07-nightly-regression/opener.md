# 29.7 Nightly regression

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves, info_cards]

1 (whiteboard story: a bug in the 'change the quantity' screen sails through a pull request because no smoke test touches it; a week later a customer finds it): "Our smoke tests run on every pull request. Six of them, each covering one important feature. But that means everything else, quantities, favourites, signing out, the web view, nobody checks on a pull request. A bug there can sail straight through, and sit on main for weeks."

2 (whiteboard metaphor: a night-shift cleaner going through an empty office floor by floor, checking every room, with a moon in the window): "So we hire a night shift. While nobody's working, a cleaner goes through the whole building, every room, every floor. Nobody's waiting for them, so they can take as long as they need. That's the nightly run. Every test, on both platforms, while the team is asleep."

3 (diagram that builds: a clock at 02:00 UTC and a 'Run workflow' button both pointing at 'nightly.yml' -> 'android-regression x3' and 'ios-regression' side by side -> 'merge-reports' -> 'nightly-report'): "Here's the shape of it. It starts on a schedule, two in the morning, U T C, or when you press a button. Android runs on three machines at once, and iOS on one Mac. At the end, one job joins all the results into a single report. In this lecture we read the schedule and the iOS job. The three Android machines and the merge get their own lectures next."

4 (info cards: 'Who finds out?', 'GitHub emails, not your team', 'a failure nobody reads is not a check'): "And one question that matters more than the YAML. When the nightly run fails at two in the morning, who finds out? Because a red run nobody reads is the same as no run at all. Let's read the file, and then answer that."
