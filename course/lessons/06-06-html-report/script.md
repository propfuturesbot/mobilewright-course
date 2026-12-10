# 6.6 The HTML report

- **Section:** 6 Your first test
- **Type:** demo
- **Length:** 6 min
- **Goal:** Write an HTML report, open it with `show-report`, filter it by status and phone, and find the steps and the failure screenshot of one test.
- **Analogy:** The terminal is a phone call about the match; the HTML report is the full replay you can pause, rewind and share.
- **Mobilewright:** 1.0.1
- **Device-verified:** no
- **Break:** `toHaveText('Hi Demo, what would you like?')` → `toHaveText('Hi Demo, what can I get you?')`

## Hook
**SAY:** The terminal is great while you are sitting in front of it. But tomorrow a developer asks you: "which test failed last night, on which phone, and what did the screen look like?" The terminal has scrolled away. You need something you can open later, click through, and send to someone else.

**SAY:** Think of a football match. The terminal is a friend calling you during the game: "two nil, one red card". Useful, but you can't see anything. The HTML report is the full replay. You can pause it, jump to the moment it went wrong, and look at it from every angle. Let's make one.

## Chunk 1: two tests to report on
```ts
test('signs in and sees the menu', async ({ screen }) => {
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123', { mask: true });
```
**SAY:** Our file has two tests you know: one signs in and sees the menu, one shows an error for a wrong password. To give the report something interesting to show, I break the first one. I change the expected greeting to "Hi Demo, what can I get you?", which is not what the app says.

**WHY:** A report full of green teaches you nothing about reading it. The day you really need the report is the day something is red, so we practise on a red one. We also keep one passing test next to it, so you can see how the report shows both.

## Chunk 2: write the report
```bash
npx mobilewright test course/lessons/06-06-html-report --reporter html
```
**SAY:** We run the file with `--reporter html`. A reporter decides how results are shown. The html reporter writes a small website into a folder called `mobilewright-report`, in the project.

**WHY:** Without this option, a project only writes an HTML report if its config file asks for one. Ours does: the config turns on the HTML report for every run, next to the terminal output. But in a project you have just joined, `--reporter html` is the one option that always works. Either way, each run replaces the last report, so open it before you run again.

## Chunk 3: open the report
```bash
npx mobilewright show-report
```
**SAY:** `show-report` starts a small web server on your computer and opens the report in your browser. At the top you see the totals: how many passed and how many failed. Below that, every test, once for each phone.

**WHY:** We use `show-report` rather than double-clicking the file in the folder, because the report loads screenshots and other files next to it, and some browsers block that when you open a page straight from disk. The server only runs on your own computer, and you stop it with Control and C in the terminal.

## Chunk 4: filter to what matters
```text
Failed            the status tab at the top
p:android         typed in the search box: one platform only
wrong password    typed in the search box: tests with these words
```
**SAY:** Click "Failed" at the top, and only the red tests stay. Type `p:android` into the search box, and only the Android results stay. Type a few words of a test name, and only those tests stay.

**WHY:** With two tests this is easy. With three hundred tests on two phones, there are six hundred rows, and you want the three red ones. Filtering by phone answers a very common question fast: does it fail on both phones, or only on one? If only on one, the problem is often platform-specific, and that changes where you look.

## Chunk 5: open the failed test
```ts
  await expect(screen.getByTestId('menu-title')).toHaveText('Hi Demo, what would you like?');
```
**SAY:** Click the red test. At the top is the same error as in the terminal: expected "Hi Demo, what can I get you?", got "Hi Demo, what would you like?". Below that, every step the test took, in order: fill, fill, tap, and the `expect` that failed, with how long each one took.

**WHY:** The step list is the replay. You can see that the fills and the tap all worked and only the last check failed. And look at the password step: it shows three stars, not the password. That is the `mask: true` option from our first test doing its job. This report gets shared with the whole team, so secrets must never appear in it.

**METHOD:** Each step in the report is one call in your test, like `locator.fill` or `locator.tap`. Click a step and the report shows the line of your file it came from.

## Chunk 6: the screenshot on failure
```ts
  await screen.getByTestId('login-submit').tap();
```
**SAY:** Scroll down in the failed test. Under attachments there is a screenshot, taken right after the test failed. It shows the menu with the real greeting. There is also the screen's element tree, which lists every element and its test ID.

**WHY:** Because the tap on Sign in worked, the screenshot shows the menu, not the sign-in screen. That one picture tells you the sign-in worked and only the greeting text differs, so it is the test that needs fixing. Our config takes screenshots only on failure, so passing tests have none, and the report stays small.

## Run
**SAY:** Here is the whole loop. Run the broken file, then `show-report`. Totals: two passed, two failed. Click Failed. Two rows: the menu test on ios, and on android. Open the Android one, read the error, look at the steps, and scroll to the screenshot. Now put the greeting back, run again, and refresh: all green.

## Remember
- `--reporter html` writes the report. `npx mobilewright show-report` opens it.
- Filter by status, by phone with `p:android`, or by words in the test name.
- Each failed test shows the error, every step, and a screenshot from the moment it failed.
- Masked text shows as stars, so the report is safe to share.

## Exercise
Break the wrong-password test instead, run the file, and open the report. Using only the report, answer: which step failed, on which phones, and what the screenshot shows. Then type `s:passed` in the search box and see what it does.
