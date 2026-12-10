# 26.1 Your first week: what you need to know

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_steps_timeline, info_cards]

1 (whiteboard title scene: "Section 26" above a laptop on a new desk, a badge that says "Day 1", and a sticky note on the screen with one line: "the tests are in the repo"): "Welcome to section 26. This one starts on a Monday morning. You've just joined a new company as a test engineer. You get a laptop, a badge, and a link to a repository. And someone says: the tests are in there, have a look around."

2 (whiteboard story, two paths from the desk: on the left, a person reading files one by one, a pile of opened files growing, a clock reading 12:00 and a confused face; on the right, a person copying an existing test, changing two lines, and a red "rule broken" stamp landing on their pull request): "Now, there are two ways people usually handle this. Some open every file, from A to Z, and by lunch they're lost in the details. Others copy the nearest test, change two lines, and open a pull request. And it breaks three rules nobody told them about. Neither one works. The first is too slow. The second is too fast."

3 (board metaphor: a traveller with a suitcase in a new city, holding a fold-out map; the main roads are drawn thick, the side streets faint; a few streets are circled): "Think about your first day in a new city. You don't walk every street. You get a map. You find the main roads, the station, where you live. And the side streets? You learn those when you need them. A test framework is the same. You need a map before you need the details."

4 (info cards, four cards appear one at a time: "How is it laid out?", "How does it run?", "What are the rules?", "Where are the gaps?"): "So what does that map have to tell you? Four things. How is it laid out: which folder holds what, and who's allowed to use whom. How does it run: what it needs, what starts the phones, what runs in CI. What are the rules, the written ones and the unwritten ones. And where are the gaps: what's tested, and what isn't."

5 (steps timeline, five map cards in a row, each with its question under it: "Layer map: layout", "One test, end to end: how it runs", "Dependency map: what it needs", "Coverage map: the gaps", "Glossary and unwritten rules: the words"): "Those four questions turn into five maps. A layer map, for the layout. One test traced from top to bottom, so you see how it really runs. A dependency map, for everything it needs from outside. A coverage map, for the gaps. And a glossary, with the rules nobody wrote down. Each map is one short markdown file, saved in the repo."

6 (whiteboard comparison: on the left, a paragraph of grey text labelled "summary"; on the right, a small diagram of boxes and arrows, every box with a file path under it, labelled "map"): "Here's the thing, though. Ask for maps, not for a summary. A summary tells you what somebody thought. A map shows what connects to what. And in a good map, every single line points to a file you can open. If it can't point to a file, it's a guess."

7 (whiteboard: a person at a desk next to a friendly robot; the robot is reading a tall stack of files very fast; the person holds a pen and a checklist; a tag on the robot says "/map-framework"): "And this is where Claude Code earns its keep. Reading a whole repository is slow for you and quick for an agent. This repo ships a skill for exactly this job, called map framework. It reads the config, every file in source, the test names and the workflows, and it writes the maps. Your job is the part it can't do for you: check them."

8 (whiteboard: the robot holding up a map with one road drawn wrong; a small magnifying glass over the wrong road; a doc in the background with the same wrong road): "Because agents make mistakes too, and the worst kind is a confident one. An agent will happily repeat a sentence from an old doc, and that doc might be out of date. So later in this section, we'll take three claims from the maps and check them against the code. One of them turns out to be wrong."

9 (whiteboard: the same laptop as scene 1, now showing the course repository; a sticky note on the side says "pretend you've never seen it"): "One more thing before we start. You've actually seen this framework before, because we built it together back in section 17. For this section, pretend you haven't. Imagine it's your first Monday at Brew Stop, and this is the company's repo. Every session you'll see is a real Claude Code session, recorded as it happened."

10 (sticky notes titled "Remember", three notes): "So, three things to remember. Ask for maps, not summaries: a map shows what connects to what. Every line in a map must point to a file you can open. And follow one test from top to bottom before you read anything else."

11 (whiteboard: a fold-out map with one road highlighted, labelled "layers", and an arrow pointing to the next lecture): "We'll start with the main roads. In the next lecture, Claude Code draws the layer map: which folders there are, and which one is allowed to import which."
