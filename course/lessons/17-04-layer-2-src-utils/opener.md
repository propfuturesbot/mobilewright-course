# 17.4 Layer 2: src/utils (opener)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene]

1 (whiteboard story: an iPhone with a grey system prompt "Open in 'Brew Stop'?" and two buttons, Cancel and Open; behind it the Brew Stop app is dimmed; on a laptop next to it, a long column of red results, each "failed in 1 ms"): "Here's a real one from building this course. We opened a deep link on the iPhone, and iOS asked: Open in Brew Stop? Nobody tapped Open. So the app stayed in the background. And every test after that failed in about one millisecond. Even the tests in the next run."

2 (whiteboard: the fix drawn as one small box labelled "navigator.open(url)", with a tick, and every test file pointing at it; a second box "device.openUrl(url)" crossed out with the label "only inside navigator"): "We fixed it in one place: a small helper that opens a link and, on the iPhone, taps Open if the prompt appears. And then we made sure nobody could go around it. That helper lives on the second floor of our building, in utils."

3 (board metaphor: a cutaway of the building showing pipes and wiring running up through every floor; a plumber with a toolbox; label "the pipes don't care what's in the room"): "Think of utils as the plumbing and the wiring. Every floor uses them. But a water pipe doesn't know whether it's feeding a kitchen or a bathroom. In the same way, our utils don't know anything about Brew Stop's screens. They're small, and each one does one job."

4 (isometric scene: the second floor of the building opened up, with four labelled rooms: "deeplinks.ts: every link in one place", "navigator.ts: open a link on both phones", "dialogs.ts: answer alerts and permission prompts", "platform.ts: pick a value for iOS or Android"): "There are four of them. Deep links, every link the app understands. Navigator, which opens them on both phones. Dialogs, for alerts and permission prompts. And platform, for the small differences between iPhone and Android. And two checker rules make sure the links and the navigator are the only way in. Let me show you this in code."
