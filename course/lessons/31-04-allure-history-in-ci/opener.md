# 31.4 Allure history in CI

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, board_narrative_scene, chart_moves]

1 (whiteboard metaphor: a doctor holding one blood-pressure reading, next to a chart of readings over a year): "One blood-pressure reading doesn't tell your doctor much. Was it high because you ran up the stairs, or because it's been creeping up all year? What matters is the line over time."

2 (whiteboard story: a CI runner box appears, writes a report, and is wiped clean; the next run appears with an empty folder): "Test reports are the same, and CI has a problem here. Every job starts on a fresh machine. The report from last night is gone. So each Allure report only knows about one run. No trend, no line over time."

3 (MotionCraft chart that builds: a trend chart of five runs, green and red bars, with an arrow from each run's 'history' folder into the next run): "Allure keeps its memory in a folder called history, inside the report. The trick is to carry that folder from one run to the next. Before you build the new report, you put the old history back into the results. And then the trend chart grows by one bar every run."

4 (whiteboard: a note pinned up: 'not in this repo yet'): "Here's an honest note before we start. This repo's workflows don't keep Allure history yet. So I'll show you the addition, step by step, and we'll prove the idea on my machine first. Let's open it."
