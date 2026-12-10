# 33.1 The brief

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_metaphor, board_narrative_scene, board_steps_timeline, info_cards]

1 (whiteboard title scene: 'Section 33' over a learner driver's car with an L plate, and an examiner with a clipboard in the passenger seat): "Welcome to section 33, the last one. Remember your driving test? For weeks you practised separately. Parking on one day, roundabouts on another, the emergency stop on a quiet street. And then one day, the examiner gets in, and you do all of it, in one continuous drive."

2 (whiteboard story: a message pops up on a laptop: 'Settings is getting attention this sprint. Can QA cover it properly?'; a tester reads it with a coffee): "So here's your drive. A message from the product owner: the Settings screen is getting work this sprint, can QA cover it properly? That's it. That's the whole brief. Which is exactly how most real requests arrive."

3 (whiteboard: the Brew Stop Settings screen drawn as a phone: 'Signed in as demo@brewstop.app', a Display name field, a Save name button, two switches, Help and feedback, Sign out, 'Brew Stop 1.0.0'): "Settings is a screen you know. It shows who's signed in, lets you change your display name, has two switches, a link to help, the sign-out button, and the version at the bottom. Some of it has tests already, from section 18. But there's no scenario file for it in docs slash scenarios. Nobody has written down what should be tested."

4 (board steps timeline, three stations left to right: '1. Catalog it', '2. Automate it', '3. Ship it'): "So the job has three parts, and you'll recognise each one. Catalog it. Automate it. Ship it through CI. Let's look at what done means for each."

5 (info cards under '1. Catalog it': 'explore on the phone', 'docs/scenarios/settings.md', 'what is already automated', 'what the framework is missing'): "Catalog it. Explore the screen on a real phone, with the explore app skill from section 24. Write the scenarios into a settings file in the catalog. Mark which ones the existing tests already cover. And check whether the framework is missing anything: a screen object, a getter, a deep link. That's walkthrough part one."

6 (info cards under '2. Automate it': 'agent drafts', 'you review', 'three green runs on both phones'): "Automate it. Pick the most valuable scenario that has no test. Let the agent draft it with the write test skill. You review it against the framework's rules. And it isn't done until it has passed three times in a row, on both phones. That's part two."

7 (info cards under '3. Ship it': 'npm run check', 'pull request checks', 'cloud run', 'Allure report', 'one triaged failure'): "Ship it. Run the same gate CI runs. Open a pull request, and let the rules and smoke jobs do their work. Run it on cloud devices. Produce an Allure report someone outside the team could read. And when something fails, read the triage before you touch the code. That's part three."

8 (whiteboard: a checklist pinned up titled 'The rules don't change' with ticks: test IDs, no sleeps, one behaviour per test, the agent writes and you review): "And the rules don't change just because it's the capstone. Test IDs, not text or coordinates. No sleeps. One behaviour per test. And when an agent writes something, you review it before it counts."

9 (whiteboard: two paths from the brief: one jumps straight to "write tests!", stumbling; the other goes calmly through three stations): "And notice the order. It's tempting to go straight to writing tests: you know the screen, you know the framework. But then you test what you happened to think of, and you can't tell anyone what you didn't cover. The catalog first means you can show the gaps, and choose them on purpose."

10 (sticky notes titled 'Remember', three notes): "So, to remember. Every real request starts vague, and the catalog is how you make it precise. The work goes in the same order every time: catalog, automate, ship. And done means green three times on both phones, through the same checks as everybody else."

11 (whiteboard: a phone on the Settings screen with a magnifying glass over it): "Do it yourself first, if you like, and then compare with mine. In the next lecture, part one of the walkthrough: we explore Settings, and write its catalog."
