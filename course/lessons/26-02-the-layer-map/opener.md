# 26.2 The layer map

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_metaphor, isometric_scene, diagram_moves]

1 (whiteboard: the new joiner from 26.1 opens a folder called src and sees six sub-folders with names but no explanation): "So it's still Monday morning. You open the source folder and there are six folders inside. Config, utils, data, screens, flows, fixtures. The names give you a hint, but they don't tell you the one thing that matters most: who's allowed to use whom."

2 (board metaphor: a building cut open, floor by floor; the ground floor holds the plumbing and power, the top floor holds the offices; a lift goes up and down, but pipes only run upwards from below): "Think of a building. The plumbing and the power are on the ground floor, and every floor above uses them. But the ground floor never reaches up into somebody's office. A framework with layers works the same way. Lower layers don't know the upper ones exist."

3 (isometric diorama: seven stacked floors labelled from the bottom: "1 config", "2 utils", "3 data", "4 screens", "5 flows", "6 fixtures", "7 tests"; small arrows point only downwards): "That's the layer map. Seven floors, from config at the bottom up to the tests at the top. Every import points down, never up. And when one points up, that's usually where the trouble starts."

4 (diagram that builds: a terminal box "/map-framework" -> an agent icon reading "CLAUDE.md", "ARCHITECTURE.md", "src/**/*.ts" -> a file "maps/LAYERS.md"): "So we'll ask Claude Code to draw it for us, with the map framework skill. It reads the docs, then it checks every import line in the code, because docs can be wrong and import lines can't. And it writes the map as a markdown file. Let's give it the job."
