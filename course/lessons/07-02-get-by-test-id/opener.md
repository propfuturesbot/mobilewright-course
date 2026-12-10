motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

# 7.2 getByTestId (opener, about 95 s)

1 (whiteboard story: Friday, a row of twelve green ticks; a designer swaps a button's words "Sign in" for "Log in"; Monday, the same twelve ticks are red crosses, while the app on the phone works fine): "In the last lecture we said a locator is an address, not a photo. So which address should you write? Here's what happens when you pick the wrong one. Your tests are green on Friday. Over the weekend, a designer changes a button from Sign in to Log in. On Monday, twelve tests are red. Nothing's broken. The app works fine. The tests were just looking for words that aren't there anymore."

2 (whiteboard metaphor: a person changing haircut, then clothes, then a name tag nickname; in their hand, the same passport, the number underlined each time): "So think of a passport. You can change your haircut, your clothes, even your nickname. Your passport number stays the same, and nobody else has it. A test ID is a passport number for an element. The button can change its words, its colour, or its place on the screen, and the ID stays the same."

3 (labeled diagram that builds: one line `testID="login-submit"` in the app's code at the top; two arrows down, to an Android phone labelled "resource-id" and an iPhone labelled "accessibility identifier"; both arrows meet again at one call `getByTestId('login-submit')`): "And here's how it works on two phones. In a React Native app like Brew Stop, the developer writes one test ID prop. On Android it shows up as the element's resource ID. On the iPhone, it's the accessibility identifier. Two different names, one idea. And get by test ID reads the right one on each phone, so your test never has to know."

4 (whiteboard: a coffee cup with "Large Masala Chai" written on it, and a small trail of steps behind it: sign in, Tea, Masala Chai, Large, Add to cart): "Today we'll order a large Masala Chai, using nothing but test IDs. Let me show you this in code."
