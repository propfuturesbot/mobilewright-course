# 6.2 Your first test

- **Section:** 6 Your first test
- **Type:** demo
- **Length:** 7 min
- **Goal:** Write a test that signs in to Brew Stop and proves the menu opened, and run it on an iPhone and an Android phone.
- **Analogy:** A test is a recipe: a list of steps, then one taste at the end to check the dish came out right.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Every morning, someone on your team opens the app, types an email, types a password, taps Sign in, and checks that the menu shows up. It takes a minute. It is boring. And one day they will forget. Let's hand that job to the computer. In the next six minutes you will write your first test, and it will do that check on two phones at once.

**SAY:** Think of a test as a recipe. A recipe has steps, in order. And at the end, you taste the food. If you never taste it, you only know that you followed the steps. You don't know the dish is good. Our test has three steps and one taste.

## Chunk 1: bring in the two tools
```ts
import { test, expect } from '@mobilewright/test';
```
**SAY:** The first line brings in two tools. `test` is how we write down one recipe. `expect` is how we taste the result at the end.

**WHY:** We import from `@mobilewright/test` and not from plain `mobilewright`, because this package is the test runner. It starts the phone connection, opens the app before each test, and writes the report. If you import from the wrong package, you have to do all of that by hand.

## Chunk 2: name the test and ask for the screen
```ts
test('signs in and sees the menu', async ({ screen }) => {
```
**SAY:** We call `test` and give it two things. First a name, in plain words, that says what the user does and what they should see. Then a function with the steps. Inside the curly braces we ask for `screen`.

**WHY:** The name is what shows up in the report when this fails at two in the morning, so write it for the person reading that report. A name like "test one" tells them nothing. "Signs in and sees the menu" tells them what broke before they open any code.

**METHOD:** `screen` is a fixture. A fixture is something the runner prepares for you before your test starts. By the time our first line runs, the phone is connected and Brew Stop is already open. We did not write any code for that. We only asked for `screen` by name.

## Chunk 3: type the email and the password
```ts
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123', { mask: true });
```
**SAY:** Two steps, same shape. First we find a field, then we type into it. `getByTestId` finds the email field by its test ID. `fill` types the text. The second line does the same for the password, with one extra option, `mask: true`.

**WHY:** We find fields by test ID because the ID is the same on iPhone and on Android, and it does not change when a designer rewords the label or the app is translated. That is why one test can run on both phones. And notice the word `await` at the start of each line. Talking to a phone takes time. `await` means "finish this step before starting the next one". Leave it out and the test types the password while the email is still being typed.

**METHOD:** `fill` clears the field first and then types, so you always end up with exactly your text, even if something was already there. `mask: true` hides the typed text in the test report. Use it for every password and token, so secrets do not end up in a report that the whole team can open.

## Chunk 4: tap the button
```ts
  await screen.getByTestId('login-submit').tap();
```
**SAY:** Now we find the Sign in button by its test ID and call `tap`. That is a real touch on the phone, in the middle of the button.

**WHY:** Look at what we did not write. There is no "wait one second" before the tap. In the app, this button is switched off until both fields have text. `tap` checks for us that the button is on the screen, switched on, and has stopped moving, and only then touches it. If we added our own wait, the test would be slower on a fast phone and still break on a slow one.

**METHOD:** `tap` waits up to five seconds for the element to be ready. If it never becomes ready, the test stops here with an error that names this exact line, which is much easier to fix than a failure three steps later.

## Chunk 5: taste the result
```ts
  await expect(screen.getByTestId('menu-title')).toHaveText('Hi Demo, what would you like?');
```
**SAY:** This is the taste at the end. We `expect` the menu title to have the text "Hi Demo, what would you like?". If it does, the test passes. If it does not, the test fails and shows us what text was there instead.

**WHY:** Without this line the test would pass even if sign-in was broken, because typing and tapping would still work. The steps only prove we pressed the buttons. The assertion proves the app did the right thing. And we check the greeting with the user's name, not just "some menu appeared", because that also proves we signed in as the right person.

**METHOD:** `toHaveText` keeps checking for up to five seconds. Brew Stop takes almost a second to sign in. We do not need to know that number. The assertion simply keeps looking until the text is right, or time runs out.

## Run
**SAY:** Now run it with `npx mobilewright test`. Watch both phones. On the left, the iPhone. On the right, the Android phone. Same file, same four lines, and you can see the email being typed on each one. In the terminal there are two results, one marked ios and one marked android. Both green. We wrote the test once and it checked two apps.

**SAY:** Now let me break it on purpose. I change the expected text to "Hi Tejasvi". Run again. Red. And the report says: expected "Hi Tejasvi, what would you like?", received "Hi Demo, what would you like?". That is a test doing its job. Always see a test fail once, so you know it can.

## Remember
- A test is steps, then a check. No check means the test proves nothing.
- Ask for `screen` and the app is already open. The runner did that for you.
- Find things by test ID so one test works on iPhone and Android.
- Put `await` in front of every step and every `expect`.

## Exercise
Write a second test in the same file named "shows an error for a wrong password". Use the same email, a wrong password, and check that the element with test ID `login-error` has the text "Wrong email or password". Run it on both phones.
