# 6.4 Running tests

- **Section:** 6 Your first test
- **Type:** demo
- **Length:** 7 min
- **Goal:** Run every test, one folder or file, one test by line or by name, and one platform, from the terminal.
- **Analogy:** The test command is a TV remote: one button plays everything, and the others jump to one channel, one show, or one room of the house.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** You have just changed one line in the wrong-password test. Now you want to see if it passes. The project has three hundred tests, on two phones, and running all of them takes twenty minutes. You are not going to wait twenty minutes to check one line. You need a way to say: run this one test, on this one phone, now.

**SAY:** The test command works like a TV remote. Press play, and everything plays. But the remote has other buttons too. One picks a channel, one picks a single show, and one picks which room the TV is in. Let's learn the buttons. Here is the file we will run. It has three tests.

## Chunk 1: three tests with clear names
```ts
test('shows the sign-in screen', async ({ screen }) => {
  await expect(screen.getByTestId('login-title')).toHaveText('Sign in to Brew Stop');
});
```
**SAY:** The first test is tiny. It checks that the app opens on the sign-in screen, by looking at the title. Below it are two tests you already know: "signs in and sees the menu", and "shows an error for a wrong password".

**WHY:** Look at the names. Each one is different, and each one says what it checks in plain words. That matters right now, because one of the ways to pick a test is by its name. If two tests were both called "login works", you could not pick one of them by name.

## Chunk 2: the wrong-password test
```ts
  await screen.getByTestId('login-password').fill('not-my-password', { mask: true });
  await screen.getByTestId('login-submit').tap();
  await expect(screen.getByTestId('login-error')).toHaveText('Wrong email or password');
```
**SAY:** This is the third test, the one we just changed. It fills a wrong password, taps Sign in, and expects the error message "Wrong email or password".

**WHY:** We mask the wrong password too. It is not a real secret, but masking every password field is a habit, and habits are what stop a real password leaking into a report one day. Now let's run this file in different ways.

## Chunk 3: run everything
```bash
npx mobilewright test
```
**SAY:** This is the play button. `npx mobilewright test` finds every test file the project knows about and runs each test on every phone in the config. Here that means the iPhone and the Android phone.

**WHY:** `npx` runs the copy of Mobilewright installed in this project, not some other copy on your computer. That way everyone on the team, and the build server, runs exactly the same version. You run everything before you push your work, to make sure your change did not break some other test you never looked at.

## Chunk 4: run one folder or one file
```bash
npx mobilewright test course/lessons/06-04-running-tests
npx mobilewright test course/lessons/06-04-running-tests/test.spec.ts
```
**SAY:** Add a path after `test`, and only the tests under that path run. The first line runs one folder. The second line runs one file.

**WHY:** When you work on one screen, you only care about the tests for that screen. Running one file takes seconds instead of minutes, so you can run it after every small change. The path is matched from the project folder, so copy it from your editor rather than typing it.

## Chunk 5: run one test by its line number
```bash
npx mobilewright test course/lessons/06-04-running-tests/test.spec.ts:14
```
**SAY:** Put a colon and a line number after the file name. Line fourteen is where our wrong-password test starts, so only that test runs.

**WHY:** This is the fastest way to run the one test your cursor is on. Most editors show the line number at the bottom of the window. The catch is that line numbers move when you add lines above the test, so this is for quick checks while you work, not for a script you keep.

## Chunk 6: run tests by name
```bash
npx mobilewright test -g "wrong password"
```
**SAY:** `-g` is short for grep, which means search. Only tests whose name contains "wrong password" will run, in every file.

**WHY:** Names do not move when you add lines, so this one is safe to keep in notes or scripts. And it searches across all files. If three files each have a test about a wrong password, all three run. That is why good, specific test names pay off here. Put the words in quotes, because the name has a space in it, and without quotes the terminal splits it into two words.

## Chunk 7: run on one platform
```bash
npx mobilewright test --project=ios
npx mobilewright test --project=android -g "wrong password"
```
**SAY:** `--project` picks the phone. In our config there are two projects, one called `ios` and one called `android`. The first line runs everything on the iPhone only. The second line combines two buttons: only the wrong-password test, only on Android.

**WHY:** Sometimes a test fails on one phone and passes on the other. While you fix it, there is no point waiting for the phone that already works. The project names come from the config file, so if your team calls them something else, use their names. And you can combine any of these options in one command.

## Chunk 8: list without running
```bash
npx mobilewright test --list
```
**SAY:** Add `--list`, and Mobilewright prints the tests it would run, with their project, but does not run them.

**WHY:** No phone is touched, so it is instant. Use it to check your filter before a long run. If you typed `-g "wrong pasword"` with a typo, the list comes back empty, and you know before you wait for anything.

## Run
**SAY:** Let's try them. Run the whole file: six results, three tests on each of two phones. Now run it with `-g "wrong password"`: two results, one per phone, and only that test runs on both screens. Now add `--project=android`: one result, and only the Android phone moves. The iPhone just sits there. Same file, same tests, and you choose exactly what runs.

## Remember
- `npx mobilewright test` runs everything. Add a path to run one folder or one file.
- `file.spec.ts:14` runs the test on that line. `-g "words"` runs tests by name.
- `--project=ios` or `--project=android` picks the phone.
- `--list` shows what would run, without touching a phone.

## Exercise
Using only `--list`, find out how many tests in the whole project have "menu" in their name, and how many of those would run on Android. Then run just the "shows the sign-in screen" test, on the iPhone only.
