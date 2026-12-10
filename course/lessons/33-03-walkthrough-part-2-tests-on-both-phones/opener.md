# 33.3 Walkthrough part 2: tests on both phones

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, board_steps_timeline, board_narrative_scene]

1 (whiteboard metaphor: a junior chef plates a dish; the head chef tastes it before it leaves the kitchen): "In a good kitchen, the junior chef can cook the dish. But nothing leaves the kitchen until the head chef has tasted it. In part two, the agent is the junior chef. You're the one who tastes."

2 (board steps timeline: 'SET-003 from the catalog' -> 'agent drafts with /write-test' -> 'you review' -> 'three green runs, both phones'): "We take SET-003 from the catalog: the Save name button stays off until the name actually changes. The agent drafts the test with the write test skill. I review it. And then it runs three times in a row on both phones."

3 (whiteboard: a scenario card with three small states drawn: a grey Save button, a blue Save button, a grey Save button again): "Why that scenario? Because it's the kind people forget. Everybody tests the happy path, saving a new name. Fewer people check that you can't save a name made of spaces. That's an edge case, and the catalog marked it as one."

4 (whiteboard: a checklist next to the head chef: "imports from fixtures", "no getBy in the test", "no sleeps", "one behaviour", "a tag"): "And the tasting isn't vague. I review against the same rules the checker enforces, plus the ones it can't, like whether the test checks the scenario at all. Same checklist as section 25. Nothing new, just all of it at once."

5 (whiteboard: a stamp 'done = 3 x green x 2 phones'): "And one rule from section 25 that doesn't bend. Passing once is not done. Let's hand it over."
