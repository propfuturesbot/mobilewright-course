motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

# 6.7 Grouping tests with describe (opener, about 80 s)

1 (whiteboard story: three test cards side by side, each starting with the same highlighted line "fill email"; a pencil changes the test ID on the first card, then the second, and skips the third, which turns red): "At the end of the last lecture, I pointed at something. Our file's growing. There's a sign-in test, a wrong-password test, and soon a locked-account test. And every one of them starts with the same line: fill in the email. Then one day the email field gets a new test ID. You fix it in one test, then another, and you miss the third."

2 (whiteboard metaphor: a filing cabinet drawer; a folder with a tab labelled "Sign in" slides out, and a cover sheet is clipped to the front of the folder): "So let's stop repeating ourselves. Think of a filing cabinet. You don't throw loose pages in a drawer. You put related pages in one folder, with a name on the tab. And if something applies to every page in that folder, you clip a cover sheet to the front, once."

3 (labeled diagram: the folder labelled `test.describe('Sign in')`, the cover sheet labelled `test.beforeEach`, two pages inside labelled with the two test names; an arrow from the cover sheet to each page, "runs before each"): "In a test file, the folder is called describe, and the cover sheet is called before each. The folder gives related tests one name. The cover sheet holds the step every test in the folder needs, and it runs before each one of them."

4 (whiteboard: the two loose sign-in test cards slide into the "Sign in" folder, and their identical first lines peel off and stick to the cover sheet): "So the tests get shorter, and the shared step lives in one place, so a change only ever happens once. Let me show you this in code."
