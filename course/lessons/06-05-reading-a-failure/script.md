# 6.5 Reading a failure

- **Section:** 6 Your first test
- **Type:** demo
- **Length:** 7 min
- **Goal:** Break a test on purpose and read its failure: which test, which phone, expected and received, the line number, and the screenshot.
- **Analogy:** A failure report is a parcel tracking page: it tells you which parcel, where it got stuck, what should have happened, what happened instead, and it has a photo from the doorstep.
- **Mobilewright:** 1.0.1
- **Device-verified:** no
- **Break:** `toHaveText('Wrong email or password')` → `toHaveText('Wrong password')`

## Hook
**SAY:** It is Monday morning. The overnight run has one red test. The person who wrote it is on holiday. There is a wall of red text in the terminal, and your manager asks: "is the app broken, or is the test broken?" You can answer that in about a minute, if you know where to look. Today we break a test on purpose, so you meet your first failure when nothing is at stake.

**SAY:** Think of a parcel tracking page when a delivery goes wrong. It tells you which parcel. It tells you where it got stuck. It says what should have happened, and what happened instead. And often there is a photo from the doorstep. A test failure gives you exactly those things. Let's learn to read them in that order.

## Chunk 1: the test we will break
```ts
test('shows an error for a wrong password', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('not-my-password', { mask: true });
```
**SAY:** This is the wrong-password test from the exercise. We fill the right email and a wrong password.

**WHY:** We break a test we know passes. That way, when it turns red, we know the only thing that changed is the one thing we changed. Break a test you have never seen pass, and you cannot tell if your change caused the red, or something else did.

## Chunk 2: the step and the check
```ts
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('login-error')).toHaveText('Wrong email or password');
```
**SAY:** We tap Sign in, and we expect the error message to say "Wrong email or password". Run it first as it is. Green on both phones. Now I change the expected text to just "Wrong password", as if someone had misremembered the message. Save, and run again.

**WHY:** This is the kind of break that really happens. Someone writes the test from memory, or the designers change the wording, and the app and the test no longer agree. Our change is on the `expect` line, so the steps above it still work, and only the check fails. That keeps the failure easy to read.

## Chunk 3: read the failure, top to bottom
```text
[ios] › course/lessons/06-05-reading-a-failure/test.spec.ts:3:1 › shows an error for a wrong password
Error: Expected element to have text "Wrong password", but got "Wrong email or password"
```
**SAY:** Here is the red text, simplified. Read it top to bottom. The first line is the parcel label. It names the phone, ios, then the file, then the test name. Below, the error line says what we expected: "Wrong password". And what we got: "Wrong email or password".

**WHY:** Always read the expected and the received side by side. Here the app shows a sensible message, and the test asks for a shorter one. So the app is fine and the test is wrong. If it were the other way round, say the app showed "Something went wrong", that would be a real bug. The two values together answer your manager's question. You will see this failure twice, once for each phone, because both phones ran the same test.

**METHOD:** `toHaveText` did not fail straight away. It kept looking for five seconds, in case the text was still changing, and only then gave up with the last text it saw. That is why a failing assertion takes a few seconds and a passing one is quick.

## Chunk 4: find the line
```text
  > 7 |   await expect(screen.getByTestId('login-error')).toHaveText('Wrong password');
      |                                                   ^
```
**SAY:** Below the message, the runner prints a few lines of our file. The arrow on the left points at line seven, and the small mark underneath points at the exact call that failed: `toHaveText`.

**WHY:** That is where it got stuck. The steps above line seven all worked, otherwise the failure would point at one of them instead. So the line number also tells you how far the test got: it typed, it tapped, and only the check failed. In most editors you can click the file name and line, and it jumps straight to that line.

## Chunk 5: a different failure: no element at all
```text
await expect(screen.getByTestId('login-eror')).toHaveText('Wrong email or password');
// Expected element to have text "Wrong email or password", but no matching element was found
```
**SAY:** Here is a second kind of failure, shown only on screen. Someone typed the test ID wrong: "login-eror", missing an r. The message is different. It does not say "but got". It says "no matching element was found".

**WHY:** Learn to tell these two apart, because they mean different things. "But got" means the element is there and its text is wrong. "No matching element" means the test could not find the element at all: a typo in the test ID, the wrong screen, or the element never appeared. That second message sends you to look at the screen, which is the next clue.

## Chunk 6: the photo from the doorstep
```text
test-results/<test folder>/screenshot-on-failure.png
```
**SAY:** Under the error, the runner lists what it saved. There is a screenshot of the phone, taken the moment the test failed. Open it. You see the sign-in screen, the email filled in, and the red message "Wrong email or password".

**WHY:** The screenshot shows what the user would have seen. It settles arguments fast. If the screenshot showed a spinner, or a crash, or a different screen, you would know at a glance that something else went wrong earlier. Our project saves a screenshot only when a test fails, so passing runs stay small. It also saves the screen's element tree, which helps when the element was not found.

## Run
**SAY:** Run the broken test on both phones. Two red results, one for ios and one for android. Read them in the order we learned: which phone and which test, expected and received, the line, the screenshot. The app said "Wrong email or password". The test asked for "Wrong password". The test is wrong. Put the text back, run again, and both go green. That loop, break, read, fix, is most of a tester's day.

## Remember
- Read a failure in order: which test and phone, expected and received, the line, the screenshot.
- "But got" means the element is there with the wrong text. "No matching element" means it was not found.
- Expected and received side by side tell you whether the app or the test is wrong.
- Always watch a new test fail once, so you know it can.

## Exercise
Break the test in a different way: change the test ID `login-submit` to `login-sumbit`. Before you run it, write down which line the failure will point at and what kind of message you expect. Then run it and check your guess.
