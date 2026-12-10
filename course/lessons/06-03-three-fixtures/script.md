# 6.3 The three fixtures: screen, device, app

- **Section:** 6 Your first test
- **Type:** demo
- **Length:** 7 min
- **Goal:** Know what `screen`, `device` and `app` are each for, ask for them in a test, and know that the app is launched again before every test.
- **Analogy:** Fixtures are a restaurant table already set before you sit down: the plate and cutlery are the `screen`, the restaurant itself is the `device`, and your booking is the `app`.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** In the last test we wrote `async`, then curly braces, and the word `screen`. We never connected to a phone. We never opened the app. And yet when our first line ran, Brew Stop was sitting there, waiting. Who did that? And what else can you ask for, besides `screen`?

**SAY:** Think of a good restaurant. When you sit down, the table is already set. The plate and cutlery are in front of you. That is what you touch. Around you is the restaurant itself: the lights, the music, the window. And somewhere there is a booking with your name on it, so they know which table is yours. Mobilewright sets three things on your table: `screen` is the plate and cutlery, `device` is the restaurant, and `app` is your booking. These ready-made things are called fixtures.

## Chunk 1: ask for `screen`
```ts
test('screen: signs in by touching the app', async ({ screen }) => {
```
**SAY:** The first test asks for one fixture, `screen`, inside the curly braces. That is all it takes. We write its name, and the runner hands it to us.

**WHY:** You only ask for what you need. If a test does not mention `device`, the runner does not hand it to you, and the reader of the test knows straight away that this test only touches the screen. The curly braces pull named things out of one object, which you saw in the TypeScript section. The names must be spelled exactly, because the runner looks them up by name.

**METHOD:** `screen` is what the user sees and touches. You find elements on it with `getByTestId`, and you act on them with `tap` and `fill`. Almost every line of almost every test starts with `screen`.

## Chunk 2: use the screen like a user
```ts
  await screen.getByTestId('login-email').fill('demo@brewstop.app');
  await screen.getByTestId('login-password').fill('coffee123', { mask: true });
  await screen.getByTestId('login-submit').tap();
```
**SAY:** These are the same three steps as our first test. Find the email field and fill it. Find the password field and fill it, masked. Find the Sign in button and tap it. Every one of them goes through `screen`.

**WHY:** Notice that none of these lines open the app first. The runner launched Brew Stop before the test began, so the test can start with the first thing a real user would do. If each test had to launch the app itself, you would copy the same setup into every test, and one typo in that setup would break them all.

## Chunk 3: ask for `device` and `app`
```ts
test('device and app: Brew Stop is the app in front', async ({ device, app }) => {
```
**SAY:** The second test asks for two different fixtures, `device` and `app`, separated by a comma. This test does not touch the screen at all.

**WHY:** `device` is the phone itself, not what is drawn on it. Later in the course you will use it to rotate the phone, fake its location, and open links. `app` is our app, Brew Stop, known by its bundle ID. A bundle ID is the app's unique name on the phone. For Brew Stop it is `com.mwcourse.brewstop`, and it is the same on iPhone and Android. We put them in their own test so you can see each one on its own.

**METHOD:** `device` has methods for the whole phone, like `getForegroundApp`, `setOrientation` and `openUrl`. `app` knows its `bundleId` and can clear its own data with `clearData`. We use `clearData` in a later section, when we test the first launch.

## Chunk 4: which app is in front?
```ts
  const foreground = await device.getForegroundApp();
  expect(foreground.bundleId).toBe(app.bundleId);
```
**SAY:** First we ask the device: which app is in front right now? `getForegroundApp` answers with that app's details, and we keep them in `foreground`. Then we expect its bundle ID to be the same as our app's bundle ID.

**WHY:** This proves the runner really did launch Brew Stop and not some other app. And look at the `expect` line. There is no `await` in front of it. That is because we are comparing two values we already have in our hands. There is nothing on the phone to wait for, so it checks once. When you check something on the screen, you use `await`, because the screen can still be changing.

**METHOD:** `toBe` checks that two plain values are exactly equal. Use it for values you already have, like a number or a piece of text you read earlier. For things on the screen, use the screen assertions like `toHaveText`, which keep retrying.

## Chunk 5: a fresh start for every test
```ts
test('every test starts with a freshly launched app', async ({ screen }) => {
  await expect(screen.getByTestId('login-screen')).toBeVisible();
  await expect(screen.getByTestId('login-submit')).toBeDisabled();
```
**SAY:** The third test signs nobody in. It just looks. We expect the sign-in screen to be visible. And we expect the Sign in button to be switched off, which means the email and password fields are empty.

**WHY:** Our first test signed in and left the app on the menu. If the app carried on from there, this test would see the menu and fail. It doesn't, because before every test the runner stops Brew Stop and launches it again. So no test depends on another, and you can run them in any order, or one on its own. One honest warning: a restart is not a wipe. Anything the app saved, like a ticked "Remember me", is still there. Clearing saved data is a separate step, which we cover later in the course.

**METHOD:** `toBeVisible` waits until the element is on the screen. `toBeDisabled` waits until the element is switched off. Both retry for five seconds, like `toHaveText`.

## Run
**SAY:** Run the file on both phones. Watch the first test: the app opens, signs in, and the menu appears. Then the app closes and opens again, on both phones, and the second test checks which app is in front. Then it restarts once more, and the third test finds a clean sign-in screen. Three tests, three fresh launches, six green results in the terminal.

## Remember
- Fixtures are things the runner prepares for you. Ask for them by name in the curly braces.
- `screen` is what the user sees and touches. `device` is the phone. `app` is our app.
- The app is launched again before each test, so tests do not depend on each other.
- A restart is not a wipe: saved data is still there.

## Exercise
Write a test that asks for `device` only, calls `device.getOrientation()`, and expects the answer to be `'portrait'`. Should that `expect` have `await` in front of it? Why or why not?
