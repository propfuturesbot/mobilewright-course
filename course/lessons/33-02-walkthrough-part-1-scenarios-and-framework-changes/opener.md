# 33.2 Walkthrough part 1: scenarios and framework changes

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_metaphor, board_steps_timeline, board_narrative_scene]

1 (whiteboard metaphor: an architect walking through an existing house with a notebook before drawing the extension): "Before an architect draws an extension, she walks through the house that's already there. Where are the pipes, which walls hold the roof up, what was built last year. Then she draws. That's part one of the capstone."

2 (board steps timeline: 'explore Settings on the phone' -> 'docs/scenarios/settings.md' -> 'compare with tests/settings/' -> 'what does the framework need?'): "Four steps. An agent explores the Settings screen on the Android emulator with the explore app skill. It writes a scenario catalog. We check it against the tests that already exist. And then we ask: does the framework need anything new before we can automate the gaps?"

3 (whiteboard story: a small robot tapping through a phone; a person behind it holding a red pen): "The agent explores, and I review. It's the loop from section 24. Nothing in the catalog counts until a person has read it."

4 (whiteboard: the Settings screen next to a nearly empty folder "docs/scenarios/" holding only sign-in.md and ordering.md): "Why start with a catalog when there are already settings tests? Because tests tell you what somebody decided to check. They don't tell you what nobody checked. The catalog lists everything worth testing, so the gaps become visible."

5 (whiteboard: a note 'reuse first' next to a screen object file): "And for the last step, remember the rule from section 27: reuse before you add. Let's start the session."
