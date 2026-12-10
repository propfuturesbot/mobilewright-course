# 26.8 Keeping the maps in the repo

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram, board_steps_timeline]

1 (whiteboard story: the new joiner's five maps sitting in a folder called "Downloads" on their laptop; months later, a second new joiner arrives at the next desk and starts from zero, opening files one by one): "So you've spent a week on five maps, and you've checked them. Now, where do they live? If the answer is your Downloads folder, here's what happens. Three months from now, the next person joins, sits at the next desk, and starts again from zero."

2 (board metaphor: a trail map at the entrance to a hiking path, in a glass case; a ranger updates it with a marker when a path is closed; hikers stop and read it before they set off): "Think of the trail map at the start of a hiking path. It's not in one hiker's backpack. It's in a case at the entrance, where everyone sees it. And when a path closes, a ranger updates it. That's what we want: maps that stay where the next person will find them, and that get updated when the paths change."

3 (labelled diagram: a repository tree; a "docs" folder with "ARCHITECTURE.md", "BEST-PRACTICES.md", "ONBOARDING.md", and a new folder "maps" with five files and a README; arrows: "why it's built this way" to ARCHITECTURE, "how to do it right" to BEST-PRACTICES, "what it looks like today" to maps): "So the maps go into the repo, in docs slash maps, right next to the docs that are already there. And they each have a different job. Architecture says why it's built this way. Best practices says how to do things right. The maps say what it actually looks like today. In this course, I kept them in each lecture's folder, so you can open exactly what the agent wrote."

4 (whiteboard: a README.md inside docs/maps with four lines: "built on 2026-12-09", "from commit 1a2b3c4", "five things to know first", "links to the five maps"): "The skill also writes a small read me for the folder. It says when the maps were built, and from which commit. That one line is more useful than it looks. A map with a date tells you how far to trust it. A map without one just looks true forever."

5 (steps timeline: a pull request card "automates ORD-007" moving along; at a checkpoint a small sign "maps still true?"; one line in COVERAGE.md updates from "ORD-007 not automated" to "automated"): "And then the important habit. Maps go stale, just like docs do. So when a pull request changes the shape of the framework, say a new layer, a new feature folder, a new workflow, the same pull request updates the map. A new test changes the coverage map. That's a one-line change, and it's far cheaper than a wrong map."

6 (whiteboard comparison: left, a person hand-editing a long map, sweating; right, the same person typing "/map-framework" again, and a diff showing three changed lines): "You don't have to keep them up to date by hand, either. Run the skill again, every month or so, and read the diff. If three lines changed, you'll see exactly which three. And the diff itself tells you how the framework moved while you weren't looking."

7 (whiteboard: the new joiner, now a few months in, handing the maps to the next new joiner, who smiles; a sticky note says "your first contribution"): "And here's my favourite part. These maps can be your very first pull request at a new company. Before your first test, you've already made the onboarding better for the next person. That's not a bad way to start."

8 (sticky notes titled "Remember", three notes): "So, to remember. Keep the maps in the repo, in docs slash maps, not on your laptop. Date them, and say which commit they came from. And when a pull request changes the framework's shape, it updates the map, or the skill rebuilds it."

9 (whiteboard: a kitchen that isn't yours, with labelled cupboards; a person with an apron reading the labels; an arrow to "Section 27"): "You've got a map of the framework now. Next, it's time to use it. In section 27, we write your first test in somebody else's framework, and we start the way a good guest does in a strange kitchen: by reading three tests before writing one."
