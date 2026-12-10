# 32.3 The triage-failure skill

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, diagram_moves, board_narrative_scene]

1 (whiteboard metaphor: a laminated checklist clipped to the wall of a hospital triage desk): "A triage nurse doesn't make it up as she goes. There's a checklist on the wall. Check the breathing, check the pulse, ask about the pain. Same questions, same order, every patient. That's what makes two nurses on two different shifts reach the same answer."

2 (whiteboard story: two different agent sessions on the same failure, one says 'app bug', the other says 'probably flaky, add a retry'): "Without a checklist, an agent will still give you an answer. It just won't give you the same answer twice. One session says app bug. The next one says it's flaky, add a retry. Neither shows its evidence."

3 (MotionCraft diagram that builds: 'SKILL.md' -> three boxes in a row: '1. collect the evidence', '2. classify: app, test, flaky, environment', '3. write the diagnosis'; under the row, two labels 'locally' and 'in CI' both pointing at it): "So the checklist is a skill, like the ones you met in section 23. It's called triage failure. Three steps: collect the evidence, put each failure in one of four boxes, and write it up in a fixed shape. And because it's just a file in the repo, the same skill works on your laptop and in CI."

4 (whiteboard: a laptop with a red test run, and a robot reading files next to it; no cloud, no GitHub logo): "So first we read the skill together. Then we'll break a test, and run a real agent session on my machine, with no GitHub involved, and see what it says."
