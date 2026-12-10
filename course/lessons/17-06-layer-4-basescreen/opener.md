# 17.6 Layer 4: BaseScreen (opener)

motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: eight screen-object classes drawn side by side; each written by a different person; one finds things by text, one by test ID, one by position, one waits with a sleep, one asserts inside an action; a reviewer scratching their head): "Picture eight screen objects written by five different people. One finds buttons by their text. One by test ID. One by position on the screen. One has a sleep in it. One checks results inside its actions. Every one of them works, today. And every one of them works differently, which means every one of them breaks differently."

2 (board metaphor: a hotel where every room is built on the same frame: same door, same light switch by the door, same "do not disturb" sign; the furniture inside each room is different): "A good hotel doesn't let every room invent its own door. Every room is built on the same frame: the same door, the light switch in the same place, the same sign to hang outside. What's inside each room can be completely different. But you always know how to get in."

3 (sticky notes on a clipboard titled "Every screen must...": "find things the same way", "say when it's ready", "know which phone it's on", "never decide pass or fail"; a tick appears next to each): "So what should every screen have in common? Four things. Find elements the same way, every time. Be able to say when it's ready, so nothing taps too early. Know which phone it's on, for the rare difference. And never decide whether a test passed. That's the test's job."

4 (labeled diagram that builds: a box "BaseScreen" at the bottom with four labelled parts: "id(testId): the only way to find", "loadedMarker: what says 'I'm ready'", "expectLoaded(): wait until ready", "os: ios or android"; above it, arrows up to "LoginScreen", "MenuScreen", "ItemScreen", "CartScreen", "TabBar" and more): "Our screens share a frame too: a base class called BaseScreen. It decides how every screen finds things, how every screen says it's ready, and which phone it's on. And it's the only place in the whole floor that's allowed to assert. Let me show you this in code."
