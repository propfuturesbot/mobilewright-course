# 11.7 Both phones at the same time: opener

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: two phones on a desk; the iPhone shows a green tick; the Android phone shows a clock whose hands spin round and round, "15:00" above it, then a red cross): "Here's something we found while making this course. One config, two projects, run both phones. The iPhone test passes. And then the Android phone just sits there. Fifteen minutes later: device allocation timed out. Same tests, same phones. One missing line in the config."

2 (whiteboard metaphor: a supermarket with one cashier who sits down at lane one; a customer queues at lane two, which has no cashier, and waits forever): "Think of a supermarket with two checkout lanes and one cashier. The cashier sits at lane one and serves that queue. Anyone standing at lane two waits, and waits, because nobody ever comes to that till. Two lanes need two cashiers."

3 (diagram that builds: a queue of test cards split into "ios" and "android"; one worker lane attached to the iPhone; the android cards pile up with a "waiting for a device" label; then a second worker lane appears attached to the Android phone and both queues flow): "In Mobilewright, the cashier is a worker. Each worker runs tests on its own phone. Leave the number out, and you get one worker. That's fine for one phone at a time. But when a run covers both phones, the second phone's tests need a worker of their own."

4 (a setting card "workers: 2" slides into the config icon; both phones turn green, "13 s"): "With two workers, both phones run side by side, and the whole run takes about thirteen seconds. It's one line in the config. Let me show you."
