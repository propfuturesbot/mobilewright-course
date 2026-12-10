# 31.2 Allure: setup

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a product manager squints at a terminal full of green ticks and file paths, looking lost): "In the last lecture, we saw the reports Mobilewright writes on every run. They're great for us. But try showing the HTML report to a product manager. File paths, project names, step titles. It reads like code, because it was made for people who write code."

2 (whiteboard metaphor: a pile of raw receipts on a desk turns into a neat monthly bank statement with a chart): "Allure is more like a bank statement. The raw receipts are still there, but it groups them, adds charts, and keeps a history. It's a report you can send to someone who has never opened the repo."

3 (MotionCraft diagram that builds: 'ALLURE=1' switch -> 'allure-playwright reporter' -> folder 'allure-results/' (many small JSON files) -> 'allure generate' (with a small Java cup icon) -> 'allure-report/' -> a browser window): "It works in two steps. First, you switch it on with ALLURE equals one, and the test run writes raw result files into a folder called allure results. Second, the Allure command line turns those files into a website. That second step needs Java on your machine."

4 (whiteboard: the words 'Playwright's test runner' under 'Mobilewright', with a plug labelled 'allure-playwright' fitting in): "Why does a Playwright reporter work here at all? Because Mobilewright runs on Playwright's test runner. So any reporter written for that runner can plug straight in. Let me show you the whole thing, step by step."
