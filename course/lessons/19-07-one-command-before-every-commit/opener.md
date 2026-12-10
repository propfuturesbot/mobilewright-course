# 19.7 One command before every commit

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_metaphor, board_narrative_scene, board_steps_timeline, board_labeled_diagram]

1 (board metaphor: a pilot doing a pre-flight checklist on a clipboard before take-off; the checklist is short, the same every flight, and the plane doesn't move until every box is ticked): "Pilots don't take off on a feeling. Before every flight, it's the same short checklist, in the same order, every single time, however experienced they are. Not because they're forgetful. Because a checklist doesn't get tired."

2 (whiteboard story: a developer commits and pushes, then goes for coffee; two minutes later, CI is red: "T8 Every test needs a tag"; the developer sighs, fixes one line, pushes again, and waits again; a clock shows ten minutes gone): "Here's the alternative. You commit, you push, you go for coffee. Two minutes later, CI is red. A missing tag. You fix one line, push again, and wait again. Ten minutes gone, for something your own machine could've told you in a few seconds."

3 (steps timeline: three gates in a row, "typecheck", "lint:framework", "lint:lessons", joined by "&&"; a red light on the second gate stops a little cart before it reaches the third; above them, one big button labelled "npm run check"): "Our checklist is one command: N P M run check. It runs the typecheck, then the framework rules, then the lesson checks. And it stops at the first one that fails, so you always see the first problem, not a pile of them."

4 (labelled diagram: the same command "npm run check" in two places, a laptop and a CI server, with an equals sign between them; under the CI server, "runs first, before any phone boots"): "And it's exactly the command CI runs first, before any phone boots. Same command, same result. So run it before you commit, every time, and CI turns into a formality. Let me show you."
