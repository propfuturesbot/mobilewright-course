# 27.6 When you think the framework is wrong

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison, board_steps_timeline]

1 (whiteboard story: the new joiner, two weeks in, reading docs/ARCHITECTURE.md with a frown; a red circle around a sentence; a thought bubble: "this is wrong, I'll just fix it"): "So you're two weeks in, and you've found things. Back in lecture 26.7, we found two sentences in the architecture doc that don't match the code. Maybe you've also noticed a screen method you'd have written differently. And the thought arrives: I'll just fix it, while I'm in here."

2 (whiteboard story continued: the first test pull request, now with 14 changed files: the new test, a rewritten doc, a renamed screen method, three tests updated to match; the reviewer's face going from calm to worried): "Here's what that looks like. Your small, one-test pull request now changes fourteen files. A new test. A rewritten doc. A renamed method, and three other tests updated to match the new name. The reviewer can't tell anymore which change is the test, and which is your opinion. And if anything breaks, nobody knows which change did it."

3 (board metaphor: a guest in someone's kitchen who has rearranged all the cupboards overnight; the host stands in the doorway holding a mug, unable to find anything): "Back to our kitchen. You're a guest. Maybe their cupboards really are badly organised. But if you reorganise the whole kitchen overnight, the host walks in the next morning and can't find a single mug. Even if your way is better, it's not your call to make alone. And you've only been there two weeks."

4 (board comparison, two columns: left "probably wrong", with "a doc sentence that doesn't match the code", "a missing variable in .env.example"; right "maybe just different", with "I'd have used Screenplay", "I'd name it clearCart()"): "So first, sort what you found into two piles. Some things are probably just wrong: a doc sentence that doesn't match the code, a variable missing from the example env file. Those are easy to fix and easy to review. Other things are just different from how you'd do it. A naming habit, a pattern you prefer. Be honest with yourself about which pile each one goes in."

5 (steps timeline, three steps: "1 ask", "2 propose separately", "3 never inside a test pull request"): "Then follow three steps. One: ask. A short message to the team. I think this doc line is out of date, am I right? Often there's a reason you couldn't see from the code. Two: propose it separately. Its own small pull request, or an issue, with the evidence: the grep, the file and line. And three: never refactor inside a test pull request. Your test goes in one, your fix goes in another."

6 (whiteboard: two neat pull requests side by side: "Add ORD-007 test" with 2 files changed, and "docs: ARCHITECTURE.md matches navigator.open" with 1 file changed; both have a green tick): "Look how much easier this is to review. Two pull requests. One adds the test: two files. The other fixes the doc: one file, with the grep output pasted in. Each one can be approved, or argued about, on its own. And neither one can hold up the other."

7 (whiteboard: an agent with a note pinned to it that says "do not rename, move or rewrite existing tests, screens or flows unless asked"; the note is a quote from the repo's docs/AI-WORKFLOW.md): "And this goes double when an agent is doing the typing. Agents love to tidy up. They'll rename a method they think is unclear, and update every caller, in the same change. That's why this repo's AI workflow doc tells the agent: don't rename, move or rewrite existing tests, screens or flows unless you're asked. The same rule is good advice for people too."

8 (whiteboard: a framework rule card "T8: every test needs a tag" with a question mark next to it, and an arrow to "Section 28"): "And what if the thing you think is wrong isn't a doc, but one of the rules the checker enforces? Then the stakes are higher, because that rule runs on every pull request. We'll come back to exactly that case at the end of the next section."

9 (sticky notes titled "Remember", three notes): "So, three things to remember. Ask first: there's often a reason you can't see yet. Propose changes separately, with the evidence. And never refactor inside a test pull request: one purpose per pull request."

10 (whiteboard: a turnstile at a train station, with a pull request card in hand instead of a ticket; "Section 28" above it): "You've got your first test through review. Next, we look at what stands between any pull request and the main branch, yours, your colleague's or an agent's. Section 28 is all about CI guardrails, and we start with the question: what should CI refuse?"
