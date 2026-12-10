# 5.1 Should you skip this section?

motioncraft_preset: highlighter
guaranteed_scenes: [board_metaphor, spotlight, info_cards, board_steps_timeline]

Code card used in scenes 3-6 (show it exactly like this, monospace, one line per row):

```ts
import { test, expect } from '@mobilewright/test';

const user = { email: 'demo@brewstop.app', password: 'coffee123' };

test('signs in and sees the menu', async ({ screen }) => {
  await screen.getByTestId('login-email').fill(user.email);
  await screen.getByTestId('login-password').fill(user.password);
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('menu-title')).toBeVisible();
});
```

1 (whiteboard story: a manual tester opens a test file for the first time; the code on the screen turns into a blur of brackets, arrows and curly braces; a thought bubble says 'what is all this?'): "Welcome to section five. If you've never written code before, the first time you open a test file it can look like a wall of brackets and arrows. And if you've written plenty of TypeScript already, you don't want to sit through an hour of basics. So this short lecture is here to help you decide: watch this section, or skip it."

2 (board metaphor: a small travel phrasebook next to a thick language dictionary; the phrasebook has sticky tabs: 'ordering coffee', 'asking directions', 'paying'): "Here's how I think about this section. It's a phrasebook for a holiday, not a language degree. When you go abroad, you don't learn the whole language. You learn the forty sentences you'll actually say: ordering a coffee, asking the way, paying the bill. This section is exactly that. Only the TypeScript this course really uses, and nothing more."

3 (spotlight: the code card from the top of this file appears, line by line): "So here's the test. Ten lines. Take a moment and read it. Don't worry about the Mobilewright parts, like get by test ID. We'll learn those properly from section six. Just ask yourself one thing: can I follow what this code is doing, line by line?"

4 (spotlight moves over the card, highlighting in turn: the import line, the `const user = { ... }` line, the arrow `async ({ screen }) =>`): "Let's check together. The first line imports test and expect from another package. Can you say what import does? The next one makes a constant called user, and it's an object with an email and a password. Then the test takes a name, and an arrow function. And inside those brackets, curly braces around screen. Do you know why those braces are there?"

5 (spotlight continues: every `await` glows, then `user.email` and `user.password`): "And then, every line starts with await. Do you know what goes wrong if you forget one? And user dot email reads a value out of the object. If all of that made sense without thinking too hard, then honestly, you can skip this section and go straight to section six. You won't miss anything."

6 (info cards, one per lecture, mapped to a highlighted part of the code card: '5.2 const, let, strings', '5.3 functions and arrows', '5.4 objects, arrays, { screen }', '5.5 async and await', '5.6 import and export', '5.7 types and red squiggles', '5.8 classes'): "If some of it was fuzzy, that's completely fine. That's what this section is for, and each lecture covers one piece of that test. Values and strings. Functions and arrow functions. Objects, arrays, and that curly-braces trick. Async and await. Imports and exports. Types, and what those red squiggles in your editor mean. And finally, classes, which we'll need for the framework in part four."

7 (board steps timeline: 'No phones needed' -> 'Each example uses Brew Stop data' -> 'Run it with one command' -> 'See the real output'): "And here's how these lectures work. You don't need a phone for any of them. Every example uses Brew Stop's own data: drinks, prices and test IDs. So it'll feel familiar later. We run each file with one command, npx tsx, and look at the real output together. And we'll break things on purpose, so you see what the mistakes look like."

8 (sticky notes titled 'Remember'): "So, to sum up. If you can read that ten-line test and explain each line, skip ahead to section six. If not, this section takes about forty minutes, and it teaches only what the course uses. And keep the code card handy, because by the end of this section, every line of it will make sense."

9 (whiteboard: the word `const` and the word `let` on two boxes, one box with a lock on it): "So, if you're staying with me, let's start right at the beginning. In the next lecture, we'll store our first values: a drink, a price, and some text."
