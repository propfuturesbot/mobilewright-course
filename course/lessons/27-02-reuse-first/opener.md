# 27.2 Reuse first

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_steps_timeline]

1 (whiteboard story: a pull request with three new files: "CartHelper.ts", "clearCart()", "waitForCartEmpty()"; a reviewer's comment bubble: "we already have this"): "Here's the most common comment on a new joiner's first pull request. We already have this. They wrote a new helper to fill the cart, a new method to clear it, and a new way to wait for it to empty. And all three already existed, under slightly different names."

2 (board metaphor: back in the friend's kitchen; before buying a new frying pan, the cook opens the cupboard and finds three): "Back in our kitchen. Before you go out and buy a frying pan, you open the cupboard. There are probably three in there already. Reuse first. Add something new only when you've checked it really isn't there."

3 (steps timeline from the scenario to the code: "arrange: two items in the cart", "act: clear and confirm", "assert: the cart is empty", each with an empty slot below it that says "what already does this?"): "So we take the scenario apart into its three parts. Arrange: two different items in the cart. Act: tap Clear cart, and confirm. Assert: the cart says it's empty. And for each part we ask one question: what in this framework already does that?"

4 (whiteboard: the new joiner typing a question to an agent: "list what I should reuse, with file links"; a sticky note on the screen: "don't write the test yet"): "I'll ask Claude Code, and I'll tell it very clearly not to write the test. I want a list, with file and line for every item. The writing is my job, in the next lecture. Let's see what's already in the cupboard."
