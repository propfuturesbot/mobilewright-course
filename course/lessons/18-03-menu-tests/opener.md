# 18.3 Menu tests

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a customer scrolling a long coffee menu on a phone, searching "latte", the list jumping to six lattes; then she types "pizza" and gets a friendly "Nothing matches your search"; a thought bubble: "good, it's not broken"): "The menu is where customers spend most of their time. They scroll it, they search it, they filter it, they long-press their favourite. And every one of those is a little promise. Search for latte, and you see lattes. Search for pizza, and the app tells you, kindly, that there's nothing, instead of just going blank."

2 (board metaphor: a librarian at a card catalogue; four drawers labelled "count", "search", "filter", "the very last card"; the librarian pulls out the last card at the very back of the drawer): "Testing a menu is like checking a library catalogue. Is everything there? Does the search find the right cards, and only those? Does a filter show just one shelf? And can you reach the very last card at the back of the drawer, or does it stop halfway?"

3 (whiteboard story: two lanes of tests; in the left lane, every test types through the sign-in form before reaching the menu, and when the form breaks all six turn red; in the right lane, the tests enter through a side door labelled "deep link", and only the one sign-in test turns red): "Here's a decision that shapes the whole file. Every menu test needs a signed-in customer. We could sign in through the form each time. But then, the day the form breaks, all six menu tests go red too, and the report sends you looking at the menu. So we come in through a side door: a deep link that signs us in."

4 (labelled diagram that builds: menu.spec.ts at the centre; a box labelled "beforeEach: auth.startSignedIn() (deep link)" above it; six test boxes around it: "shows the whole menu (@smoke)", "search narrows the list", "no match says so", "category filter", "scroll to the last item", "long press = favourite"; arrows from each to small icons from src/data: "counts", "menu", "priceOf"): "So our menu file has six tests, one for each promise, and every one of them comes in through that side door, straight onto the menu. None of them types a number or a price. They all come from the data layer. Let's see it in code."
