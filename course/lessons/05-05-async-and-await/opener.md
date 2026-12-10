# 5.5 async and await (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_steps_timeline]

1 (whiteboard story: a laptop sends 'tap Sign in' to a phone across the room; the message travels slowly along a dotted line; meanwhile the laptop is already shouting 'is the menu there yet?'): "Remember the chain from section two? Your test is on the laptop, and every command has to travel to the phone, get done there, and come back. That takes time. A tap might take a few hundred milliseconds. Starting an app takes seconds. And your computer is so fast that, if you let it, it'll race on to the next line long before the phone has finished the last one."

2 (board metaphor: a coffee counter; a customer orders and gets a numbered ticket, '42'; the barista makes the drink; the screen calls '42'; only then does the customer pick it up and walk off): "Think about ordering at a busy coffee counter. You order, and you get a ticket with a number on it. The coffee isn't ready yet; the ticket is a promise that it will be. In code, that ticket is literally called a Promise. And await means: stand here, holding the ticket, until your number is called. Don't walk off to the table with an empty hand."

3 (board steps timeline, two rows. Top row 'with await': fill email -> fill password -> tap Sign in -> check menu, each step starting after the previous one ends. Bottom row 'without await': all four steps start at the same moment, and 'check menu' finishes first, with a red cross): "Here's what that means for a test. With await, each step waits for the one before it: fill the email, then the password, then tap, then check. Without await, the code fires off every step at once and moves on, so the check can run before the tap has even happened. And async is the small word you put on a function to say: there's waiting in here. You can only use await inside an async function."

4 (whiteboard: a pretend phone made of cardboard, next to an editor tab 'async.ts'): "We don't need a real phone to see this. We'll make a pretend one, where every tap takes a moment, and watch what the order looks like with await, and without it. Let me show you this in code."
