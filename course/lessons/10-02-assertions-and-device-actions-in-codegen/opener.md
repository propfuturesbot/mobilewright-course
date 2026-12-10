# 10.2 Adding assertions and device actions in Codegen: opener

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, board_labeled_diagram, info_cards]

1 (whiteboard: last lecture's recorded test as a page, with a big red circle around the empty space where checks should be; a note in the margin "no expect!"): "Last time, Codegen recorded our latte order, and the test passed. But we had to add every check by hand, because Codegen only wrote down what we did, not what we expected to see."

2 (whiteboard metaphor: the dictation machine again, but now the speaker holds up a highlighter and says "note: this must say five dollars", and the page gets a highlighted line): "Here's the good news. Our dictation machine has a second mode. Instead of only taking down what you do, you can point at something and say: write this down as a fact. This must say five dollars. That turns into an expect line."

3 (labeled diagram of the Codegen toolbar, built one label at a time: "Assert text" (an icon with letters), "Assert value" (a constant icon), "View tree" (a tree icon), "Copy test"; above the phone picture: "Home", "Back", "Set location", "Open URL"): "And Codegen has a toolbar for it. Over the code, Assert text and Assert value. Over the phone, buttons for things that aren't a tap at all: Home and Back, Set location, which moves the phone's GPS, and Open URL, which opens a link like a deep link. And a view tree, for elements that are too small or too hidden to click on the picture."

4 (info cards: "Assert text -> toHaveText", "Assert value -> toHaveValue", "Open URL -> device.openUrl", "Set location -> device.setGeolocation"): "Every one of these buttons writes a line you already know. Assert text writes to have text. Assert value writes to have value. Open URL writes device dot open URL. Set location writes device dot set geolocation."

5 (whiteboard: a little warning sign next to the phone: "recorded on ONE phone"): "One thing to keep an eye on, though. You record on one phone. And whatever that phone did, Codegen writes down, even if the other phone would never do it. Let's record and see what I mean."
