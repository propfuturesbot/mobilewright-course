# 9.1 What an assertion is

- **Section:** 9 Assertions and auto-waiting
- **Type:** concept
- **Length:** 3 min
- **Goal:** Explain the difference between a step and an assertion, and say what a good assertion checks.
- **Analogy:** A delivery driver's route proves they drove to your street. The photo of the parcel on your doorstep proves it arrived.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Here is a story that happens on real teams. A test signs in to the app every night. It is green for three weeks. Then a customer writes in: nobody can sign in. The test types the email, types the password and taps the button. Every step works. It just never checks what happens after the tap. It is green because it never asks the question.

**SAY:** Think about a parcel delivery. The tracking page says the driver drove down your street. That proves the driver did their job of driving. It does not prove your parcel is on your doorstep. What proves that is the photo of the parcel at your door. In a test, the steps are the route. The assertion is the photo.

## Slide 1: Steps prove you pressed buttons
- **Image:** A delivery van parked on a quiet residential street at dusk, the driver walking away from it with empty hands, no doorsteps visible.
**SAY:** A step is something the test does: tap, fill, swipe. When a step passes, it tells you one thing. The button was there and the tap landed. It tells you nothing about what the app did next. The app could show an error, a blank screen, or the wrong user's name, and every step would still be green.

## Slide 2: Assertions prove the app did the right thing
- **Image:** A close-up of a cardboard parcel resting on a doormat in front of a blue front door, lit by a porch light, seen from the angle of a phone camera.
**SAY:** An assertion is a sentence about the screen that must be true. We write it with `expect`. "Expect the menu title to have the text Hi Demo." If the sentence is true, the test carries on. If it is false, the test stops and fails, and the report shows what it expected and what it found. Every test needs at least one. A test with no assertion can only fail by crashing.

## Slide 3: Check what the user cares about
- **Image:** A paper coffee cup on a cafe counter with a handwritten name scrawled on its side, a hand reaching in to pick it up, the writing blurred and unreadable.
**SAY:** "Some menu appeared" is a weak check. "The greeting says Hi Demo" is a strong one, because it also proves we signed in as the right person. Ask yourself: if this feature broke in the worst way, would my assertion notice? A cup that arrives is good. A cup with your name on it is better.

## Slide 4: Assertions on the screen wait
- **Image:** A waiter standing calmly near a restaurant table, hands folded, watching a diner who is still eating, warm evening light.
**SAY:** The app on a phone is never instant. A spinner turns, a list loads, a price changes. So the assertions we put on the screen do not look once. They keep looking until the sentence is true, or until time runs out. That is the waiter from the next lecture, who comes when you put your fork down. In this section you will meet the assertions that wait, the ones that do not, and how to tell them apart.

## Slide 5: See it fail once
- **Image:** A smoke alarm on a kitchen ceiling with a hand pressing its test button, a thin wisp of steam from a kettle below.
**SAY:** You test a smoke alarm by pressing its button, not by waiting for a fire. Do the same with an assertion. When you write a new one, change the expected text and run it. If it goes red, it works. If it stays green, it is not checking anything, and it is better to find that out today than after three weeks.

## Remember
- Steps prove you pressed buttons. Assertions prove the app did the right thing.
- Every test needs at least one `expect`, and it should check what the user cares about.
- Assertions on the screen keep checking until true. You never add a wait for them.
- Break each new assertion once, on purpose, to prove it can fail.

## Exercise
Open the test from lecture 6.2. Delete the last line, the `expect`, and run it with the wrong password. Notice that it passes. Put the line back and run it again with the wrong password. Write one sentence about what changed.
