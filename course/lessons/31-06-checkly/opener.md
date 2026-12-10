# 31.6 Checkly

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, diagram_moves, board_narrative_scene]

1 (whiteboard story: a team with three different dashboards open on three monitors: web checks, API checks, and a blank one labelled 'mobile'): "Some teams already use Checkly to watch their website and their APIs. And when the mobile tests show up, the first question is: can those results go to the same place?"

2 (whiteboard metaphor: a power strip; several different plugs, Allure, Datadog, Checkly, all fit the same kind of socket): "Remember why Allure worked? Mobilewright runs on Playwright's test runner, so a reporter built for that runner plugs straight in. Checkly publishes a reporter for Playwright, and Mobilewright's docs list it as an integration. Same socket, another plug."

3 (MotionCraft diagram: 'env.ts: CHECKLY=1' -> 'mobilewright.config.ts: reporters.push(...)' -> '@checkly/playwright-reporter' -> 'Checkly'; an off switch shown on the env line): "And we add it the way we added Allure. Behind a switch, an environment variable. Off by default, so nobody's test run depends on an account they don't have."

4 (whiteboard comparison: left, a team checking three separate tools every morning; right, the same team looking at one screen with web, API and mobile rows): "Why would a team want that? Because every extra dashboard is one more place nobody checks. If the web checks and the API checks already live in Checkly, putting the mobile results there too means one place to look in the morning, and one set of alerts."

5 (whiteboard: a sticky note 'add-on: not wired into this repo'): "To be clear, this one is an add-on. It's not wired into this repo, and I'll say exactly what's verified and what isn't. Let's look at the change."
