# 33.6 Interview questions: fundamentals

motioncraft_preset: highlighter
guaranteed_scenes: [board_metaphor, info_cards, board_comparison, board_narrative_scene]

1 (whiteboard metaphor: a pilot doing a pre-flight check; the examiner asks 'why' after each item): "A pilot's examiner doesn't just ask what the checklist says. They ask why each item is on it. Interviews for test automation are the same. They'll ask what you'd do, and then why. So for each question here, I'll give you a model answer, and the why behind it."

2 (question card: 'How do you choose a locator?'; answer card fills in beneath it: 'test ID first, then role and name, then text; never coordinates'): "Question one. How do you choose a locator? Model answer: a test ID first, because it's stable and it's the same on iOS and Android, so one line works on both phones. If there's no test ID, the role and the accessible name, which is also what a screen reader uses. Text after that, knowing it breaks when the wording or the language changes. And coordinates only as the very last resort, because they break on a different screen size."

3 (question card: 'What does auto-waiting actually do?'; a timeline: 'find', 'visible?', 'enabled?', 'still moving?', 'tap'): "Question two. What does auto-waiting do? Model answer: before an action like tap, the framework keeps checking until the element is on the screen, enabled, and not moving, and only then acts, up to a time limit. And assertions on an element retry until they match or time out. Then add the subtle part, because it's what they're listening for: an expect on a plain value, like a string you already read, doesn't wait. It checks once."

4 (board comparison: left 'sleep(3000)' with two outcomes: 'too short: flaky', 'too long: slow'; right 'wait for a condition': 'as long as needed, no longer'): "Question three, almost always asked: why not just add a sleep? Model answer: a sleep is a guess about timing. On a fast machine it wastes time on every run. On a slow CI machine it's too short, and the test fails for no reason. Waiting for the thing you actually need, a screen, a message, a button switching on, takes exactly as long as it has to."

5 (question card: 'What makes a test flaky, and how do you find one?'; four small icons: a clock, a shared box, a spinning wheel, a cloud): "Question four. What makes a test flaky, and how do you find one? Model answer: a flaky test passes and fails with no change to the code. The usual causes are timing, data left over from another test, tests that depend on running in a certain order, animations, and the environment. To find one, run it many times with no retries, for example repeat each twenty, retries zero. To fix it, fix the cause. A retry hides it, it doesn't fix it."

6 (question card: 'Emulator, simulator or real device?'; three phones side by side with short labels): "Question five. Emulator, simulator, real device: what's the difference? Model answer: the Android emulator runs a full Android system image as a virtual device. The iOS simulator runs iOS apps on the Mac itself, which is why it only exists on macOS. Both are fast and free, good for most functional tests. Real devices catch what those can't: real hardware, real performance, and for iOS, they need a signed app."

7 (question card: 'Tell me about a platform difference you hit'; two phones with one small difference highlighted on each): "Question six. Tell me about a difference between iOS and Android you've had to handle. Use a real one, and you've got several from this course. Android reports a React Native alert's title as empty, so we assert the message instead. iOS reports each piece of React Native text twice in the element tree, so counting text gives double. Then say where the fix lives: in the screen object, not in the test, so every test gets it for free."

8 (whiteboard: one test file with arrows to two phones, a question mark over the arrows): "Question seven, the open one: how can one test run on both phones? Model answer: the test describes what the user does, using locators that mean the same thing on both platforms. The framework turns each step into the right commands for iOS or Android. And the config has one project per platform, so the runner runs every test once per phone."

9 (sticky notes titled 'Remember', three notes): "So, to remember. Answer with the choice and the reason, never the choice alone. Bring one real example from your own work for every answer. And if you don't know, say how you'd find out. That's an answer too."

10 (whiteboard: the same interview room, the question card now says 'framework and AI'): "In the next lecture, the harder half: questions about framework design, CI, and how you work with AI agents."
