# 14.3 Web locators and assertions

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, board_comparison, diagram_moves]

1 (whiteboard story: the Help screen on a phone; a magnifying glass hovers over the web page part and finds only one word, "Help and feedback", then a thought bubble from a tester: "what else can I find in here?"): "In the last lecture, we got inside the Help page, but we only read one heading, by its CSS id. That's like walking into a shop and only checking the sign above the till. A real test needs to find the name field, the message box, the Send button. So, what are our options in there?"

2 (board metaphor: the shop inside the shopping centre; inside, the same shelf is described five ways on five sticky notes: "aisle 3, shelf B", "the shelf labelled Tea", "the one that says 'Earl Grey' on it", "the one with the price tag 'TEA-01'", "the big shelf by the window"): "Think about how you'd ask for something in a shop. Aisle three, shelf B. Or, the shelf labelled Tea. Or, the one with Earl Grey written on it. They all lead to the same shelf, but some descriptions survive a re-arranged shop much better than others."

3 (comparison board, two columns: left "Native: screen.", rows getByTestId, getByRole, getByText, getByLabel, getByPlaceholder; right "Web: page.", rows locator('#css'), getByRole, getByText, getByLabel, getByPlaceholder, getByTestId (data-testid); matching rows joined by lines): "And here's the good news. Inside the page, you get the same family of locators you already know from section 7. Get by role, get by text, get by label, get by placeholder, get by test ID. Plus one more, locator, which takes a CSS selector. The names match the native ones on purpose. But they read HTML, not the accessibility tree, so a label means a real label tag, and test ID means the data dash test ID attribute."

4 (diagram that builds: an arrow from a web locator into a small loop labelled "check, wait, check again", out to a tick; beside it, a list of assertion names appearing one by one: toHaveText, toBeVisible, toBeEmpty, toHaveCount): "And the checks work the same way too. Web assertions keep retrying until they match, or until they time out, just like the native ones. To have text, to be visible, to be empty, to have count. Same habits, different shop. Let me show you this in code."
