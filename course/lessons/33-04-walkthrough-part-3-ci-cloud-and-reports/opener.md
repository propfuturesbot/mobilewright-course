# 33.4 Walkthrough part 3: CI, cloud and reports

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, diagram_moves, board_narrative_scene]

1 (whiteboard metaphor: a parcel going through a sorting centre: scanned, weighed, routed, tracked to a door): "Writing the test is like packing the parcel. It still has to get to the door. Scanned, weighed, routed, tracked. Part three is the delivery."

2 (MotionCraft diagram that builds: 'npm run check' -> 'pull request: rules -> android-smoke + ios-smoke' -> 'cloud.yml: real devices' -> 'Allure report' -> a red mark -> 'ai-triage comment'): "Here's the route. The same gate on my machine first. Then a pull request, with the rules job and the two smoke jobs. A run on cloud devices. An Allure report of the result. And when something goes red, the triage comment."

3 (whiteboard: two columns, 'ran on my machine' and 'needs the repo on GitHub'): "I'll be straight with you about one thing. The parts that happen on my machine, you'll see run for real. The GitHub parts need this repo pushed to GitHub with its secrets set, and I'll show you exactly what they look like there."

4 (whiteboard: three audiences around one test: a reviewer looking at green checks, a manager looking at an Allure page, a tired developer reading a triage comment): "And each stop has an audience. The reviewer sees the checks on the pull request. The product owner gets an Allure page. And whoever is on call gets a triage comment instead of a red cross and a mystery."

5 (whiteboard: a single script file titled 'ship.sh'): "Everything fits in one short script. Let's go through it."
