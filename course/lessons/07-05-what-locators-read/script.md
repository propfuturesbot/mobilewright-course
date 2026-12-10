# 7.5 What each locator reads on iOS and Android

- **Section:** 7 Locators
- **Type:** concept
- **Length:** 6 min
- **Goal:** Know which native property each locator reads on Android and on iPhone, and predict when a locator will behave differently on the two phones.
- **Analogy:** Two countries fill in the same form differently: one has a box for "nickname", the other doesn't, so the nickname ends up written in the "name" box.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Last lecture ended with a puzzle. On the Brew Stop menu, `getByText('Espresso')` finds the first row on Android, and finds nothing on the iPhone. Same app, same screen, same word on the glass. Today we open the hood and see what each locator actually reads on each phone. Once you have seen the table, that puzzle takes ten seconds to solve.

## Slide 1: Each phone writes its own description
- **Image:** Two customs officers at neighbouring desks in an airport hall, each filling in a different paper form about the same suitcase standing between them.
**SAY:** When a test asks for the screen, the phone sends back a description of every element on it. A tree of boxes, each with a few properties. Android and iPhone both do this, but they fill in different forms. Android has a property for the visible text. iPhone does not. It puts what it would say out loud into the label. Mobilewright's job is to read the right property on each phone, so your one locator means the same thing on both.

## Slide 2: getByTestId, two names for one idea
- **Image:** Two luggage tags with the same printed barcode, one tied to a red suitcase and one to a blue suitcase, on an airport baggage belt.
**SAY:** `getByTestId` reads the resource-id on Android and the accessibility identifier on iPhone. They are different properties, but they mean the same thing: an ID for tools, which users never see. In React Native one `testID` prop fills in both. On Android the full resource-id often starts with the app's package name and the word "id". Mobilewright lets you leave that part off. That is why test IDs are the most predictable locator: same value, same meaning, both phones.

## Slide 3: getByLabel, what a screen reader says
- **Image:** A person wearing earbuds, eyes closed, holding a phone close and touching the screen with one finger, in a sunny cafe.
**SAY:** `getByLabel` reads the accessibility label. On Android that is the content description. On iPhone it is the accessibility label. Both are what the screen reader says aloud when a user touches the element. When a developer sets a label in React Native, both phones report it. So labels behave the same on both, as long as the developer set one.

## Slide 4: getByText, where the two phones differ
- **Image:** A cafe chalkboard menu with soft, unreadable chalk marks, one whole row covered by a single wide strip of brown paper.
**SAY:** Here is the difference. `getByText` reads the element's text. If there is no text, it falls back to the label, and then to the value. On Android, every piece of printed text is its own element with its own text. So the word "Espresso" inside a menu row is an element, and `getByText('Espresso')` finds it.

**SAY:** iPhone does not report text separately. A plain piece of text gets a label equal to its words, so for a simple title it works the same. But a Brew Stop menu row is one big button with the label "Espresso, $3.00". iPhone treats the whole row as one element and hides the words inside it. So on iPhone the only thing to match is the full label. `getByText('Espresso')` asks for a text that is exactly "Espresso", and on iPhone no such element exists. That is the puzzle solved.

## Slide 5: Fixing the puzzle
- **Image:** A hand holding a single brass key with a numbered tag over a wooden board full of identical-looking hooks and keys.
**SAY:** There are three fixes, from best to worst. Best: use the row's test ID, `menu-item-1`. It is the same on both phones. Second: use the label with the full words, `getByLabel('Espresso, $3.00')`, which both phones report. Or a role with a pattern, like we did for Earl Grey. Worst: `getByText('Espresso', { exact: false })`. It does find the row on iPhone, because "Espresso" is inside the label. But on Android it now matches the row and the word inside it, and partial text matches grow over time.

## Slide 6: getByPlaceholder and getByRole
- **Image:** An empty paper form on a clipboard with faint grey pencil guide lines inside each box, a pen resting across it.
**SAY:** `getByPlaceholder` reads the grey hint inside an empty field. Android calls it the hint. iPhone calls it the placeholder value. It means the same on both.

**SAY:** `getByRole` reads the element's native type. Android calls a text field an EditText. iPhone calls it a TextField. Mobilewright keeps a table that maps both of these to the role `textfield`. Then the `name` is matched against the label first, and the text after that. Not every role exists on both phones. iPhone has tabs, links and alerts. Android has checkboxes and radio buttons. When a role exists on only one phone, your test can't use it on both.

## Slide 7: The rule that falls out of this
- **Image:** Two phones, one iPhone and one Android, propped side by side against a coffee cup, both showing the same green tick on screen.
**SAY:** So here is the rule. Prefer locators that read the same property on both phones: test ID first, then role and label. Use text for words that stand alone, like titles, messages and empty states, not for words inside a bigger button. And always run a new locator on both phones before you trust it. One green phone proves half.

## The table (on screen)
| Locator | Android reads | iPhone reads |
| --- | --- | --- |
| `getByTestId` | resource-id | accessibility identifier |
| `getByLabel` | content description | accessibility label |
| `getByText` | text, then label | label (no separate text) |
| `getByPlaceholder` | hint | placeholder value |
| `getByRole` | native type, name from label then text | native type, name from label |

## Remember
- Test ID and label read the same idea on both phones.
- On iPhone, `getByText` matches the accessibility label, because iPhone has no separate text.
- Words inside a labelled button are hidden on iPhone. Use the button's test ID or full label.
- Not every role exists on both phones. Run every new locator on both before trusting it.

## Exercise
For each of these, predict whether it finds an element on Android, on iPhone, or both, then check your guesses with the Inspector, two lectures from now: `getByText('Sign in to Brew Stop')`, `getByText('Coffee')` on the menu, `getByLabel('Show Tea')`, and `getByLabel('Espresso, $3.00')`.
