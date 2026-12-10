# 30.9 Timeouts, parallel runs and test data on cloud

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, chart_moves]

1 (whiteboard story: a test green on a laptop turns red on the cloud: 'Timed out 5000ms waiting for menu-title'): "Here's the first thing that happens to almost everyone on a cloud. The suite that's green on your laptop goes red on the cloud. Not because of a bug, but because of a timeout. The menu was coming. It just took longer than five seconds to get here."

2 (whiteboard metaphor: a phone call to a friend in the next room versus a call to a friend on another continent, with a satellite delay): "Think of talking to someone in the next room, and then on a call to the other side of the world. Same conversation, but every answer takes a moment longer. That's a cloud phone. Every tap and every check crosses the internet and back."

3 (chart that builds: two bars per step, 'local' short and 'cloud' longer, for tap, fill, check; then a dashed line at 5 s and a higher one at 30 s): "So three things change on a cloud, and none of them are in the tests. How long we wait. How many phones run at once. And how test data is shared when several phones run together. Let's see where each one lives."
