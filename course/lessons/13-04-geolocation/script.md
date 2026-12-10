# 13.4 Geolocation: test "near me" without leaving your desk

- **Section:** 13 Deep links, dialogs, geolocation and app data
- **Type:** demo
- **Length:** 8 min
- **Goal:** Set the phone's location from a test, answer the location permission prompt, and check that Brew Stop picks the right nearest store.
- **Analogy:** A flight simulator: the pilot never leaves the ground, but the instruments say Tokyo.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** Brew Stop has a button that says "Find my nearest store". It has stores in San Francisco, New York, London, Bengaluru, Tokyo and Sydney. How do you test that someone standing in Tokyo is sent to the Tokyo store? You are not going to fly there. And if you test it from your own desk, you only ever test one city.

**SAY:** Pilots have the same problem. They need to practise landing in Tokyo without going to Tokyo. So they sit in a simulator, and the instruments tell the plane it is over Tokyo. We are going to do that to the phone. The phone stays on your desk. We tell it that it is in Tokyo, and the app believes it.

## Chunk 1: name the places
```ts
const TOKYO = { latitude: 35.6762, longitude: 139.6503 };
const LONDON = { latitude: 51.5074, longitude: -0.1278 };
```
**SAY:** A location is two numbers: latitude, which is how far north or south, and longitude, which is how far east or west. We store Tokyo and London as two named constants at the top of the file.

**WHY:** We give them names so the test reads like a sentence: set the location to Tokyo. Raw numbers in the middle of a test tell the reader nothing, and one mistyped digit moves you to the middle of the sea. Notice London's longitude is negative. West of Greenwich is negative, east is positive.

## Chunk 2: always put the real location back
```ts
test.afterEach(async ({ device }) => {
  await device.setGeolocation(null);
});
```
**SAY:** Before we fake anything, we write the clean-up. `test.afterEach` runs after every test in this file. Inside it we call `setGeolocation` with `null`, which removes our fake location.

**WHY:** The fake location is set on the phone, not on our app. Every app with location permission sees it, and it can outlive our test. If we did not clear it, the next test file, or your own maps app, would still think it is in Tokyo. We put this in `afterEach` and not at the end of the test because `afterEach` runs even when the test fails halfway. Clean-up at the end of a test is skipped exactly when you need it most.

**METHOD:** We ask for `device` here, not `screen`. `screen` is what the user sees and touches. `device` is the phone itself: its location, its orientation, opening links. `setGeolocation(null)` clears the override.

## Chunk 3: move the phone to Tokyo
```ts
  await device.setGeolocation(TOKYO);
```
**SAY:** First line of the test. We call `device.setGeolocation` and pass it Tokyo. From this moment, when any app asks the phone "where am I?", the phone answers with these two numbers.

**WHY:** We set the location first, before we open the Stores screen, so that the very first answer the app gets is the fake one. If we set it after the app has already asked, the app may be holding the real position and we would be testing your desk again. One more thing to know: this sets where the phone is. It does not give the app permission to ask. That is a separate step, and it is next.

**METHOD:** `setGeolocation` checks your numbers before it sends them. Latitude must be between minus ninety and ninety. Longitude must be between minus one hundred eighty and one hundred eighty. Outside that, it throws straight away, which catches swapped numbers early.

## Chunk 4: answer the permission prompt
```ts
  screen.on('dialog', async (dialog) => {
    if (dialog.type() === 'permission') await dialog.accept();
  });
```
**SAY:** The first time an app asks for location, the phone shows its own prompt: allow, or don't allow. This block tells Mobilewright what to do when any dialog shows up. If the dialog is a permission prompt, accept it.

**WHY:** That prompt is drawn by the phone, not by Brew Stop. It has no test ID, and its buttons have different words on iPhone and Android. So we do not look for a button by its text. We say what we mean, accept, and Mobilewright presses the right button on each platform. We also check the type, because we only want to say yes to permission prompts. If some other alert appeared, for example an error, we want the test to notice it, not to click it away.

**METHOD:** `screen.on('dialog', ...)` registers a listener. It does nothing until a dialog appears. `dialog.type()` tells you if it is an alert, a confirm, a prompt or a permission. `dialog.accept()` presses the positive button and `dialog.dismiss()` presses the negative one. We register the listener before the tap that causes the prompt, so it is already listening when the prompt appears.

## Chunk 5: go to the Stores screen and ask
```ts
  await openLink(device, screen, 'brewstop://stores');
  await screen.getByTestId('stores-find').tap();
```
**SAY:** `openLink` (the helper from 13.1, which wraps `device.openUrl` and taps the iPhone's Open prompt) opens a deep link that takes us straight to the Stores screen, already signed in. Then we tap the "Find my nearest store" button.

**WHY:** This test is about location. It is not about signing in. If we typed the email and password here, a bug on the login screen would make our location test fail, and the report would point us at the wrong place. The deep link skips everything that is not what we are testing. The tap is what makes the app ask for permission, and our listener from the last step answers it.

## Chunk 6: check the app chose Tokyo
```ts
  await expect(screen.getByTestId('stores-nearest-name'))
    .toHaveText('Brew Stop Shibuya', { timeout: 15_000 });
  await expect(screen.getByTestId('stores-nearest-distance'))
    .toHaveText('Less than 1 km away');
```
**SAY:** Two checks. The nearest store's name should be "Brew Stop Shibuya", which is the Tokyo store. And the distance should say "Less than 1 km away", because we placed the phone exactly on top of it.

**WHY:** The first check has a longer timeout, fifteen seconds. Getting a position is one of the slow things a phone does, and the permission prompt has to be answered first. Remember, a timeout is a limit, not a delay: on a healthy phone this passes in a second or two. We check the distance as well as the name, because a bug that picks the right store by luck would still show the wrong distance.

## Chunk 7: fly to London in the same test
```ts
  await device.setGeolocation(LONDON);
  await screen.getByTestId('stores-find').tap();
  await expect(screen.getByTestId('stores-nearest-name'))
    .toHaveText('Brew Stop Covent Garden', { timeout: 15_000 });
```
**SAY:** Now we change the location to London, tap the button again, and expect the Covent Garden store. One test, two cities, and nobody moved.

**WHY:** Checking a second city proves the app reads the location each time and has not just remembered the first answer. A test with only Tokyo would pass even if the app showed Tokyo to everyone. This time there is no permission prompt, because the phone remembers that we said yes. That is also why a permission test is only reliable on a phone where the app's data was cleared first, which is the next lecture.

## Run
**SAY:** Run it on both phones. On the iPhone you will see the system prompt flash up and disappear as Mobilewright accepts it. On Android the prompt looks different and the button has different words, and the same line of our test handles it. Then the card appears: Brew Stop Shibuya, less than one kilometre away. Then it changes to Covent Garden.

**SAY:** A note for later. If you run this on a cloud phone, check that your provider supports setting location. Where it is not supported, Mobilewright raises a clear "unsupported" error and does not fail silently.

## Remember
- `device.setGeolocation` moves the phone. It does not grant permission.
- Clear it in `afterEach` with `setGeolocation(null)`, so it is undone even when the test fails.
- Answer system prompts with `screen.on('dialog')` and `accept`, never by button text.
- Test two places, so you know the app is really reading the location.

## Exercise
Add a test for Sydney (latitude -33.8688, longitude 151.2093) and expect "Brew Stop Circular Quay". Then write one more test where the listener calls `dialog.dismiss()` and expect the element `stores-denied` to have the text "Location permission denied". Why might that second test fail if you run it after the first one on the same phone?
