# 17.8 Layer 4: the tab bar as a shared component (opener)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: four phone screens side by side, Menu, Cart, Stores, Settings, each with the same bar at the bottom: "Menu | Cart | Stores | Settings"; above them, four screen-object boxes each with its own copy of "tab-cart" scribbled in, one of them spelled "tab-carts"): "Back in 16.3, one line had no home. Tab cart. The tab bar sits at the bottom of the menu, the cart, stores and settings. So which screen object should own it? If the answer is all four, you get four copies, and sooner or later one of them is spelled wrong."

2 (board metaphor: the hotel again, a cutaway of one floor: four different rooms, and one corridor with a lift that every room opens onto; a sign on the lift: "shared by every room"): "In the hotel, the corridor and the lift don't belong to any one room. Every room opens onto them, but nobody builds a private lift into room 204. They're built once, and shared."

3 (whiteboard story: an Android phone with the keyboard still open after typing a name; the tab bar hidden behind it; a finger taps where "Menu" should be and lands on the letter "b"; the next step shows a red cross): "And here's the nasty part. On Android, after you type into a field, the keyboard can stay open. It covers the tab bar. So a test taps where the menu tab should be, and hits a key instead. The tap is lost, and the next step fails for a reason that has nothing to do with it."

4 (labeled diagram that builds: a small box "TabBar extends BaseScreen" with "tab(name)" and "open(name)"; arrows into it from "OrderFlow.openCart()", "the settings test: tabs.open('menu')", and "the cart test: expect(tabs.tab('cart'))"): "So the tab bar gets its own small class: a component, written once, used from everywhere. A flow uses it to open the cart. Tests use it to switch tabs, and to check the cart count. And it deals with that keyboard problem inside itself, once. Let me show you this in code."
