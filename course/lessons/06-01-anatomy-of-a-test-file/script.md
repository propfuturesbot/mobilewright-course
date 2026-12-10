# 6.1 Anatomy of a test file

- **Section:** 6 Your first test
- **Type:** concept
- **Length:** 5 min
- **Goal:** Look at any Mobilewright test file and name its five parts: the import, `test`, the name, the function with its steps, and `expect`.
- **Analogy:** A test file is a recipe card: a title at the top, the tools you need, the steps in order, and one taste at the end.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** On your first day in a new team, someone sends you a file and says: "this is the login test, can you check it?" It is ten lines long. You have never seen a test file before. You don't need to understand every symbol yet. You only need to know the five parts, because every test you will ever read has the same five parts, in the same order.

**SAY:** Here is the picture to keep in your head. A test file is a recipe card. A recipe card has a title. It lists the tools you need. It gives the steps in order. And it ends with "taste, and check it is right". Let's go through the card, part by part.

## Slide 1: A test file is a recipe card
- **Image:** A worn paper recipe card propped against a jar of flour on a wooden kitchen counter, the handwriting soft and out of focus, a wooden spoon lying beside it.
**SAY:** This is the whole test we will write in the next lecture. Read it top to bottom, like a recipe card. One line at the top brings in the tools. Then one test, with a name, some steps, and a check at the end. That is all a test file is. Most files hold a few tests, one after the other, and each one is its own recipe.

## Slide 2: The import brings the tools to the counter
- **Image:** A cook's hands laying out two tools on a clean marble counter before starting: a whisk and a small tasting spoon, nothing else around them.
**SAY:** The first line is the import. It says: import `test` and `expect` from the package `@mobilewright/test`. Think of it as laying your tools on the counter before you cook. `test` is how you write down one recipe. `expect` is your tasting spoon. Without this line, the file does not know what `test` or `expect` mean, and your editor underlines them in red before you run anything.

## Slide 3: `test` and its name
- **Image:** A row of labelled glass jars on a pantry shelf, each with a blank paper label tied on with string, one jar slightly pulled forward.
**SAY:** Next comes `test`, followed by a name in quotes. The name is plain words: what the user does, and what they should see. For example, "signs in and sees the menu". This name is what appears in the report when the test fails. So write it for the person who will read that report late at night, maybe you. A name like "test one" tells them nothing. A good name tells them what broke before they open the code.

## Slide 4: The function holds the steps
- **Image:** Overhead view of ingredients set out in a neat line on a chopping board, in the order they will be used: eggs, flour, butter, a pinch of salt.
**SAY:** After the name comes a function. That is the part in curly braces, and it holds the steps, one per line, in order. At the start of the function you see `async`, and in front of each step you see `await`. Talking to a phone takes time, so `await` means "finish this step before the next one". And inside the round brackets the test asks for `screen`. That is a fixture: something the runner sets up for you. When your first step runs, the phone is connected and the app is already open.

## Slide 5: `expect` is the taste at the end
- **Image:** A chef in a busy kitchen lifting a small spoon of sauce from a pan to taste it, steam rising, eyes focused.
**SAY:** The last line starts with `expect`. This is the taste. You point at one thing on the screen, and you say what it should be. For example, expect the menu title to have the text "Hi Demo, what would you like?". If the app shows that, the test passes. If not, it fails and tells you what it saw instead. A test with no `expect` only proves that you pressed some buttons. It never proves the app did the right thing.

## Slide 6: Read any test in five questions
- **Image:** A finished plate of pasta on a wooden table next to the same worn recipe card, a fork resting on the plate's edge.
**SAY:** So when someone hands you a test, ask five questions. What tools does it import? What is the test called? What does it ask for, like `screen`? What are the steps? And what does it check at the end? If you can answer those five, you can read the file. In the next lecture we write exactly this test ourselves, line by line, and run it on two phones.

## Remember
- Every test file has five parts: import, `test`, the name, the steps, `expect`.
- The name is for the person reading a failed report. Say what the user does and sees.
- `await` goes in front of every step, because talking to a phone takes time.
- A test is steps, then a check. No check means the test proves nothing.

## Exercise
Open `course/lessons/06-02-your-first-test/test.spec.ts`. Without running it, point to each of the five parts and write one sentence about what each one does.
