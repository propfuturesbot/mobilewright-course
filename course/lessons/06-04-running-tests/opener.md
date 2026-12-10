motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

# 6.4 Running tests (opener, about 80 s)

1 (whiteboard story: a tester changes one line in a file; behind them a wall of 300 small test boxes on two phones, and a clock showing "20 min"; the tester looks at the clock, then at the one changed line): "In the last lecture, every run started the app fresh, test after test. That's great for safety, but it costs time. Picture this. You've just changed one line in the wrong-password test. The project has three hundred tests, on two phones, and running all of them takes twenty minutes. You're not going to wait twenty minutes to check one line."

2 (whiteboard metaphor: a TV remote, drawn large; a big Play button in the middle, and smaller buttons around it labelled channel, show, room): "So think of the test command as a TV remote. Press play, and everything plays. But the remote has other buttons too. One picks a channel, one picks a single show, and one picks which room the TV's in."

3 (diagram that builds: `npx mobilewright test` in the middle, with arrows out to four boxes: a path (one folder or file), `:line` (one test), `-g "name"` (tests by name), `--project` (one phone); a fifth box `--list` drawn dashed, "nothing runs"): "That's exactly how it works. The plain command plays everything. Add a path, and you get one folder or one file. Add a line number, and you get one test. Add a name, and you get every test with those words in it. Add a project, and you pick the phone. And there's one button that runs nothing at all, it just shows you what would run."

4 (whiteboard: the remote drawn again, with a sixth small button labelled `--list`; a magnifying glass over a list of test names and no phones moving; then a cursor in an editor): "That last one is the one I reach for before every long run. So, enough about the remote. Let me show you each of these buttons on a real file."
