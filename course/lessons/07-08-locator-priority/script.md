# 7.8 The locator priority, and when an element has no good locator

- **Section:** 7 Locators
- **Type:** concept
- **Length:** 4 min
- **Goal:** Choose a locator in a fixed order, test ID, role, label, text, and know what to do when an element has none of them.
- **Analogy:** A test ID is a passport number, unique and unchanging; visible text is a nickname, easy to use but it changes and other people share it.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Six months from now, someone on your team changes a button's words, moves a list, or translates the app. Some of your tests will break. Which ones? The answer was decided today, the moment you picked each locator. This lecture gives you one rule for picking, so that next spring your tests survive.

## Slide 1: Passport or nickname
- **Image:** An open passport lying on a cafe table next to a paper coffee cup with a blank sticker on its side.
**SAY:** You have two ways to be found. Your passport number is unique, it is only for officials, and it never changes. Your nickname is friendly and easy to say, but it changes, and other people have the same one. A test ID is the passport. Visible text is the nickname. Everything else sits between them.

## Slide 2: The order
- **Image:** Four wooden steps leading up to a cafe door, lit by morning sun, the top step clean and the bottom step worn.
**SAY:** Here is the order. First, test ID. It is written for tests, so nothing else has a reason to change it. Second, role with a name. It is how a screen reader finds the element, and it is checked against the element's real type. Third, label, which is what the screen reader says. Fourth, text, the words on screen. Each step down is easier to change by accident.

**SAY:** This is also the order the Inspector uses when it recommends a locator. So if you copy its first suggestion, you are already following the rule.

## Slide 3: But use text when the words are the point
- **Image:** A barista leaning over a counter, calling out while holding up a finished coffee cup toward a waiting customer.
**SAY:** The order is for finding things. Checking is different. When the test is about what the user reads, an error message, a greeting, an empty list, then check the words. Find the element by its test ID, and use `toHaveText` to check what it says. Or use `getByText` when the words themselves are what proves the app works.

## Slide 4: When there is no good locator
- **Image:** A developer and a tester sitting side by side at one laptop in a bright office, the tester pointing at the screen while the developer types.
**SAY:** Sometimes an element has no test ID, no label, and words that appear five times on the screen. You will be tempted to write something fragile: `nth(7)`, a long chain of filters, or tapping at a fixed point on the screen. Don't. Coordinates break on every new screen size, and a phone farm has dozens of sizes. A fragile locator is a test that will fail for no reason, at the worst moment.

**SAY:** Instead, ask the developers for a test ID. In React Native it is one prop, `testID`. On Android it becomes the resource-id, on iPhone the accessibility identifier. It takes a developer two minutes. And if you ask for a label too, the app gets better for everyone who uses a screen reader. That's a good trade.

## Slide 5: While you wait
- **Image:** A sticky note on the edge of a laptop screen with a hand-drawn arrow, beside a half-finished cup of coffee.
**SAY:** Until the ID arrives, use the best you have. Narrow with a chain or a filter from the last lectures, and leave a short comment saying the locator is temporary and which ticket adds the test ID. Avoid `getByType`. It reads the raw native type name, which is different on iPhone and Android, so it almost never works on both. When the ID lands, swap it in.

## Remember
- Order of preference: test ID, then role, then label, then text.
- Find by something stable, then check the words with an assertion.
- Never use coordinates or long position chains. Ask for a test ID instead.
- A test ID costs a developer minutes and saves your team hours.

## Exercise
Open the Inspector on the Brew Stop Settings screen. For each element, write down its recommended locator. Find one element with no test ID, and write the one-line request you would send a developer to add one.
