# 15.5 Finding flaky tests

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, chart_moves]

1 (whiteboard story: a CI dashboard on Monday, all green; Tuesday, one red; Wednesday, green again, nobody changed anything; a team in a meeting, one person saying "just re-run it"): "Every test in the last lecture failed every single time. That's the easy kind. Here's the hard kind. A test is green on Monday, red on Tuesday, green again on Wednesday, and nobody changed a thing. Someone says, just re-run it. It passes. Everyone moves on. Until a real bug hides behind that same shrug."

2 (board metaphor: a coin being flipped; a single flip lands heads with a big green tick; then a row of twenty flips appears beneath it, a mix of heads and tails): "Think of checking whether a coin is fair. You flip it once, it's heads. Does that prove anything? Not really. Flip it twenty times, and now you can see the pattern. A flaky test is the same. One green run tells you almost nothing. Twenty runs in a row tell you the truth."

3 (chart that builds: a bar chart titled "the same test, 20 runs per phone"; the Android bar is all green, 20 of 20; the iPhone bar is part green and part red; a callout on the red part: "flaky"): "And that's exactly what we'll do. Take one test, run it twenty times on each phone, with no retries, and read the result. All green, you can trust it. All red, it's broken, not flaky. A mix of the two? That's a flaky test, caught before it ever reaches CI. And I'll use a real one, the one that fooled me while building this course. Let me show you."
