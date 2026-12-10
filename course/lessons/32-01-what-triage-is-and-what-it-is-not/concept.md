# 32.1 What triage is, and what it is not

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, board_narrative_scene, info_cards, board_comparison]

1 (whiteboard title scene: 'Section 32' over a hospital front desk; a triage nurse with a clipboard, a short queue of patients): "Welcome to section 32. Picture the emergency room. Before any doctor sees you, a triage nurse does. She doesn't operate. She looks at each patient, asks a few questions, and decides who needs the doctor right now, and who can wait."

2 (whiteboard story: a pull request goes red at 6 pm; a developer is on the train, a tester is asleep in another time zone; nobody looks until morning): "Now a pull request. The tests go red at six in the evening. The developer's on the train. The tester is asleep in another time zone. Nobody looks until the morning, and then the first twenty minutes go on the same question: what actually broke?"

3 (MotionCraft diagram that builds: 'Pull request workflow fails' -> 'AI triage starts' -> reads 'reports' -> writes 'one comment on the pull request' -> a person reading it with a coffee): "This section builds a triage nurse for that moment. When the pull request workflow fails, an AI agent starts, reads the reports, and posts one comment on the pull request: a first diagnosis. So the first person who looks has a head start."

4 (info cards, four cards: 'app bug', 'test bug', 'flaky', 'environment'): "What does that diagnosis say? For each failure, it sorts it into one of four groups. An app bug: the app did the wrong thing. A test bug: the test is wrong. Flaky: it fails sometimes for no real reason. Or the environment: no device, the app wouldn't install, the cloud ran out of phones. And it says why, with evidence."

5 (comparison board: left column 'Triage does' with ticks: reads, sorts, explains, suggests a next step; right column 'Triage does not' with crosses: change code, re-run until green, merge, decide): "And here's what it's not. It doesn't fix anything. It doesn't change a line of code. It doesn't re-run the tests until they go green, and it certainly doesn't merge. It reads and it comments. A person decides."

6 (whiteboard: a stamp 'a guess' over a diagnosis with no evidence, and a stamp 'a diagnosis' over one with quotes from the report): "One rule makes the whole thing useful. A diagnosis must show its evidence. 'The total showed three dollars, the test expected three fifty, and here's the line.' Without the evidence, it's just a guess, and a confident guess is worse than none."

7 (whiteboard: a coin with 'tokens' on it, dropped into a slot only when a red light is on): "One more thing to be honest about. This is the course's own build. It's not a Mobilewright feature. Mobilewright's own docs keep agents out of the CI loop, because an agent session costs tokens on every run. Our version only runs when something has already failed. A green run costs nothing extra."

8 (whiteboard comparison: left, a person opening five files and a report at 9 am with a frown; right, the same person reading one comment that points at the right file, with a coffee): "So what does that buy you? Not a fix. Time. The first twenty minutes of every investigation are the same: which test, which phone, what did the screen show, what changed. The agent does those twenty minutes while you're asleep, and points you at the right file. You still decide what it means."

9 (sticky notes titled 'Remember', three notes): "So, to remember. The agent runs only when something failed, and it can read and comment, but not change code. Triage sorts and explains. A person decides. And a diagnosis without evidence is a guess."

10 (whiteboard: an evidence table with a magnifying glass over 'junit.xml', 'error-context.md', 'screenshot', 'view tree', 'diff'): "Before an agent can diagnose anything, it needs the right evidence in front of it. In the next lecture, we break a test on purpose and look at everything the failed run leaves behind."
