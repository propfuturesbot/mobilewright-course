# 5.2 Values, variables and strings (opener)

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a test file with the text 'demo@brewstop.app' typed in thirty places, highlighted in yellow; then a message pops up: 'the demo account changed'; a tired person edits them one by one): "Imagine a test suite where the demo email is typed out by hand in thirty places. Then one day the demo account changes. Now someone has to find all thirty, and they'll miss one, and that test will fail for a reason nobody understands. The fix is to write the value down once, give it a name, and use the name everywhere."

2 (board metaphor: a kitchen shelf with labelled jars; one jar is sealed with tape and labelled 'shop: Brew Stop'; the other is an open jar with a chalk label 'price: 4' being rubbed out and rewritten as '5'): "Think of jars on a kitchen shelf, each with a label. Some jars are sealed. Once you've filled them, the contents never change. That's const. Others have a chalk label, and you can empty them and refill them. That's let. In TypeScript, a variable is just a jar with a name on it."

3 (labeled diagram: three boxes in a row, 'text' with the value 'Latte' in quotes, 'number' with the value 4, and 'template string' with a backtick string `Added Large ${drink} to your cart` where the ${drink} slot fills with 'Latte'): "And what goes in the jars? For this course, mostly two things. Text, which we write inside quotes, like Latte. And numbers, like four. Then there's one more kind of text that we'll use all the time: the template string. It uses backticks, and it has little slots that get filled in with other values. That's how we'll build messages and test IDs."

4 (whiteboard: an empty editor window with a file tab 'values.ts', and a terminal underneath with `npx tsx values.ts`): "So let's put a drink and a price into some jars, and build a few strings out of them. Let me show you this in code."
