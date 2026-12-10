# 29.10 Merging reports

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a manager in the morning opening four separate report links, one per machine, flicking between browser tabs and asking 'so did last night pass or not?'): "Sharding gave us a problem. Last night's run happened on four machines: three Android and one Mac. So now there are four reports. And the first person who opens them in the morning has one simple question: did last night pass? They shouldn't have to open four tabs to find out."

2 (whiteboard metaphor: four people each writing one chapter of a book on loose pages; at the end an editor binds the pages into one book): "Think of four writers, each writing one chapter. You don't send the reader four stacks of paper. An editor collects the chapters, and binds them into one book. Each machine writes its chapter as a blob report: raw results, not a web page yet. And one last job is the editor."

3 (diagram that builds: four boxes 'blob-android-1', 'blob-android-2', 'blob-android-3', 'blob-ios' -> 'download-artifact: blob-* into all-blob-reports' -> 'npx mobilewright merge-reports --reporter html' -> one 'nightly-report'): "The flow: every test job writes a blob report and uploads it. The merge job downloads all of them into one folder, and runs npx mobilewright merge-reports. Out comes one HTML report, with every test from every machine. Now, how does a job know to write a blob instead of the usual report? That's a setting in our config. Let's start there."
