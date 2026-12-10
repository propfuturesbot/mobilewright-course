# 28.1 What CI should refuse

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, board_narrative_scene, info_cards, board_steps_timeline]

1 (whiteboard title scene: "Section 28" over a train station turnstile; people of all kinds walk up to it, a manager in a suit, a new joiner, a small robot; each one taps a ticket): "Welcome to section 28. Picture a turnstile at a train station. It doesn't care who you are. The station manager, a tourist, a kid on the way to school. No ticket, no entry. And it doesn't get tired at six in the evening, or let you through because you look like you're in a hurry."

2 (whiteboard story: a Friday-evening pull request; the reviewer is tired and clicks approve; inside the diff, a small "test.only" is circled; the next run shows 1 test instead of 31): "Now compare that with a tired reviewer on a Friday evening. They skim the diff, it looks fine, they click approve. And hidden in there is one test dot only. In a repo with no guardrails, the next full run reports one test, instead of thirty-one. And it's green. Everything looks fine, and almost nothing was tested."

3 (board metaphor: the turnstile again, with a pull request card in place of a ticket, and a robot and a person both queueing): "So that's what CI is for: the turnstile for pull requests. In section 19 we said a rule that isn't checked isn't a rule. CI is where the checking stops being optional. And from section 20 on, some of the people walking up to the turnstile are AI agents. The turnstile treats them exactly the same."

4 (info cards, five cards: "type errors", "framework rule breaks", "test.only", "failing smoke tests", "flaky new tests"): "So what should it refuse? Five things. Code that doesn't type-check. Code that breaks a framework rule, like a test with no tag, or a sleep. A test dot only, which quietly switches off every other test. Smoke tests that fail on either phone. And new tests that are flaky."

5 (info cards again, the first four turn green with a tick and a file name each: "typecheck: rules job", "framework rules: rules job", "test.only: T5 and forbidOnly", "smoke tests: android-smoke, ios-smoke"; the fifth, "flaky new tests", stays grey with a question mark): "Here's how this repo does on that list, honestly. The first four are covered. Types and rules: the rules job. Test dot only: a rule in the checker, and a setting in the config. Smoke tests: one job per phone. The fifth isn't. Nothing in the pull request workflow runs a new test several times to prove it's stable. A retry shows up flakiness in the report, but it doesn't block the merge."

6 (steps timeline from left to right: "rules, about 1 minute, no phone" -> splits into "android-smoke" and "ios-smoke", each "boots a phone"): "And the order matters. The cheap check runs first: the rules job needs no phone, and it's done in about a minute. Only if it passes do the two smoke jobs start, and each of those has to boot a phone. So most mistakes are caught in that first minute, before anyone pays for a simulator."

7 (whiteboard: a hand writing a sign next to the turnstile: "flaky new tests: checked by a person, until a job does it"): "So what about the gap? For now, it's covered by a person. The rules say a new test has to pass three times in a row before you open the pull request, and the template asks you to say you did. That's a promise, not a check. We'll come back to it."

8 (sticky notes titled "Remember", three notes): "So, to remember. A rule that CI doesn't enforce will be broken by Friday. The same gates apply to people and to agents. And the fast checks run first, so most mistakes are caught in a couple of minutes."

9 (whiteboard: a YAML file open on the board with the word "rules" highlighted at the top of the jobs list): "In the next lecture, we open the pull request workflow and read the first job, the rules job, line by line. And then we break a rule on purpose, to watch it refuse."
