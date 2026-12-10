# 28.6 When a guardrail is wrong

motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_comparison, board_steps_timeline, info_cards]

1 (whiteboard story: a developer staring at a red rules job at 6 pm; three tempting buttons float next to them: "comment out the rule", "|| true", "admin merge"): "Sooner or later it happens. The rules job is red, and you're sure your code is fine. It's six o'clock. And there are three tempting ways out. Comment out the rule. Add or true after the command so it can never fail. Or ask an admin to merge it anyway."

2 (board comparison: left, "work around it", with the three buttons and a small crack spreading across the guardrail; right, "change it in the open", with a pull request titled "rules: T5 also catches a wrapped test.only"): "All three have the same problem. They change the guardrail in secret. Nobody reviews it, nobody knows why, and next week somebody else relies on a rule that isn't really there anymore. The alternative is boring, and it works: change the rule in the open, like any other code."

3 (highlighter scene: the pr.yml Datadog step with "|| true" highlighted in green and a note "optional upload: fine"; next to it, "npm run check || true" highlighted in red with a note "a gate: never"): "And to be fair, or true isn't always wrong. This repo uses it, on the optional Datadog upload, because a failed upload shouldn't fail a pull request. That's a decision written in the file, where everyone can see it. On a gate, it would quietly switch the gate off. Same two words, completely different meaning."

4 (info cards, two kinds of problem: "the rule is right, this line is the exception: framework-allow with a reason, on that one line"; "the rule itself is wrong or too weak: change the rule, in its own pull request"): "So first, ask which kind of problem you've got. Sometimes the rule is right, and your line is a real exception. Then you use the reviewed exception from section 19: framework allow, the rule's ID, and a reason, on that one line. A reviewer sees it, and it's done. But sometimes the rule itself is wrong, or too weak. Then you change the rule."

5 (whiteboard: the wrapped test.only from 28.3 slipping past rule T5, with the checker's green tick, and a small speech bubble "the pattern missed it"): "Remember the test dot only from lecture 28.3, written across two lines? The checker missed it, and only the runner's forbid only setting caught it. That's a rule that's too weak. The fix isn't to grumble about it. It's a small pull request that makes the rule better."

6 (steps timeline: "1 say what's wrong, with an example", "2 change the rule and its message", "3 add the case that proves it", "4 update the docs", "5 a separate pull request, reviewed by the owners"): "Here's the recipe. One: say what's wrong, with a real example, like that wrapped line. Two: change the rule, and its message if it needs it. Three: prove it, by running the checker on the bad example and seeing it fail. Four: update best practices, so the reason is written down. And five: put it in its own pull request, reviewed by whoever owns the framework. Not inside the test pull request that ran into it."

7 (whiteboard: the same five steps, with a small robot following them exactly; a note: "agents propose rule changes, people approve them"): "And when an agent hits a rule it thinks is wrong? Same recipe, with one difference. It stops and tells you. It can draft the rule change, but it doesn't put it in the same pull request as its test, and a person decides. An agent that quietly loosens the rule that blocked it is exactly what these guardrails exist to stop."

8 (whiteboard: a guardrail on a road being moved by a crew in hi-vis jackets, with a sign "road works, approved", while cars keep driving safely): "Guardrails aren't sacred. Roads change, and the rails move with them. The point is who moves them, and how. A crew, in daylight, with a plan, not one driver at night with a spanner."

9 (sticky notes titled "Remember", three notes): "So, from this section, three things to remember. A rule that CI doesn't enforce will be broken by Friday. The same gates apply to people and to agents. And when a guardrail is wrong, change it in the open, in its own pull request. Never work around it."

10 (whiteboard: a factory line with inspection points, a quick check at each station and a big inspection booth at the end; "Section 29" above it): "We've got the guardrails, and we know who's allowed to move them. Next, we zoom out to the whole pipeline. In section 29, we start with the big question for CI: what to run, and when. On every pull request, on every merge, and every night."
