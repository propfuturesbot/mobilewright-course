# 9.2 Auto-waiting: why we never write sleep

- **Section:** 9 Assertions and auto-waiting
- **Type:** demo
- **Length:** 8 min
- **Goal:** Explain how Mobilewright waits for the app, and write a test for a slow screen with no sleeps in it.
- **Analogy:** A good waiter watches your table and comes when you put your fork down. A bad waiter sets a timer for ten minutes.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Here is the most common reason a mobile test fails when nothing is wrong with the app. The test taps Sign in. The app shows a spinner for a moment while it talks to the server. The test does not wait. It looks for the menu straight away, finds nothing, and fails. On your laptop it passed. In CI, on a slower machine, it is red.

**SAY:** Picture two waiters. The first one sets a timer. Ten minutes after you sit down, he comes to take your plate, whether you have finished or not. Sometimes you are still eating. Sometimes you have been sitting with an empty plate for eight minutes. The second waiter just watches. The moment you put your fork down, she is there. Mobilewright is the second waiter. Let's see the timer first, so you know what not to do.

## Chunk 1: the timer, which is the wrong way
```text
await screen.getByTestId('login-submit').tap();
await sleep(2000);                       // hope two seconds is enough
await expect(screen.getByTestId('menu-title')).toBeVisible();
```
**SAY:** This is the timer. Tap Sign in, sleep for two seconds, then check. People write this because it works on their machine the first time.

**WHY:** It is wrong in both directions. Brew Stop takes about one second to sign in, so on a fast phone we waste a second in every test, and a suite of three hundred tests wastes five minutes. On a slow cloud phone sign-in might take three seconds, and then two is not enough and the test fails. A sleep is a guess, and the guess is always either too long or too short. This code is on screen only as a warning. It is not in our test file.

## Chunk 2: tap, with nothing after it
```ts
  await screen.getByTestId('login-submit').tap();
```
**SAY:** Here is our real test. The email and password are filled in above, same as before. Then we tap Sign in. And then there is no sleep. The very next line is the check.

**WHY:** `tap` has already done some waiting for us before it touched the button. It checked four things: the button exists, it is visible, it is enabled, and it has stopped moving. It looks again every tenth of a second until all four are true. So the waiting before an action is handled. What is left is the waiting after it, and that is the job of the assertion.

**METHOD:** The actions that wait like this are `tap`, `doubleTap`, `longPress` and `fill`. They give up after five seconds by default and throw an error that tells you which of the four checks never came true.

## Chunk 3: the assertion is the waiter
```ts
  await expect(screen.getByTestId('menu-title')).toBeVisible();
  await expect(screen.getByTestId('login-spinner')).toBeHidden();
```
**SAY:** First line: we expect the menu title to be visible. Second line: we expect the sign-in spinner to be hidden. Neither line fails straight away. Each one keeps looking at the screen, again and again, until what we said is true.

**WHY:** This is the waiter watching the table. If sign-in takes three hundred milliseconds, the first line passes after three hundred milliseconds. If it takes three seconds on a slow phone, it passes after three seconds. The test is always as fast as the app, and never faster. We never had to know how long sign-in takes, so when the developers make it slower or faster, our test does not change.

**METHOD:** `toBeVisible` retries for five seconds by default. `toBeHidden` is special: it also passes when the element is not on the screen at all, which is what we want here, because the app removes the spinner when it is done.

## Chunk 4: waiting for text to change
```ts
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('40 items');
```
**SAY:** The menu has its own short loading time. While it loads, this line of text says "Loading menu". When it is ready, the same line says "40 items". We expect it to have the text "40 items".

**WHY:** This is where a hand-written check goes wrong. If we read the text ourselves, right now, we would get "Loading menu" and fail. `toHaveText` does not read once. It reads, sees the wrong text, waits a moment, and reads again, until the text is right. That is why you should assert with `expect` and not read a value and compare it yourself. Reading gives you this instant. Asserting gives you the instant when it becomes true.

**METHOD:** `toHaveText` trims spaces at the ends and collapses extra spaces inside, so small layout differences between iPhone and Android do not break it. Use `toContainText` when you only care about part of the text.

## Chunk 5: more time for one slow step
```ts
  await expect(screen.getByTestId('menu-count'))
    .toHaveText('40 items', { timeout: 10_000 });
```
**SAY:** Sometimes one step really is slow. A big download, a payment, a map. For that one line, we pass a `timeout` of ten thousand milliseconds, which is ten seconds.

**WHY:** This is still not a sleep. A sleep of ten seconds always costs ten seconds. A timeout of ten seconds costs ten seconds only when the app is broken. When the app is healthy, the line passes the moment the text appears. So a timeout is a limit on our patience, not a delay. And we raise it on one line only, because raising it everywhere means every real failure takes twice as long to report.

## Run
**SAY:** Run both tests on both phones. Watch the spinner on each phone. It shows for a moment, and the test carries on the instant it goes. Now look at the times in the terminal. The whole sign-in test takes a few seconds, and almost all of that is typing. There is no dead time anywhere.

**SAY:** If you want to prove the point to yourself, put a two second sleep back in, run it twenty times with `--repeat-each=20`, and compare the total time. Then take it out again.

## Remember
- Never write a sleep. It is always too long or too short.
- Actions wait before they act: exists, visible, enabled, not moving.
- Assertions wait after: they keep checking until true, five seconds by default.
- A timeout is a limit, not a delay. Raise it on the one slow line only.

## Exercise
In the menu, typing in the search field with test ID `menu-search` changes the count line. Write a test that signs in, fills the search field with "latte", and expects `menu-count` to have the text "6 items". Do not use any sleep. Then change "latte" to a word that matches nothing and expect the element `menu-empty` to be visible.
