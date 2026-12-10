# Exercises

One small task per lecture, to do on your own after watching it. Each links to that lecture's code folder in `course/lessons/`.

Run everything from the repo root, with an iPhone simulator and an Android emulator running (Windows: Android locally, iPhone on a cloud device, see section 4).

## Section 6: Your first test

### 6.1 Anatomy of a test file
Code: [`course/lessons/06-01-anatomy-of-a-test-file/`](course/lessons/06-01-anatomy-of-a-test-file/)

Open `course/lessons/06-02-your-first-test/test.spec.ts`. Without running it, point to each of the five parts and write one sentence about what each one does.

### 6.2 Your first test
Code: [`course/lessons/06-02-your-first-test/`](course/lessons/06-02-your-first-test/)

Write a second test in the same file named "shows an error for a wrong password". Use the same email, a wrong password, and check that the element with test ID `login-error` has the text "Wrong email or password". Run it on both phones.

### 6.3 The three fixtures: screen, device, app
Code: [`course/lessons/06-03-three-fixtures/`](course/lessons/06-03-three-fixtures/)

Write a test that asks for `device` only, calls `device.getOrientation()`, and expects the answer to be `'portrait'`. Should that `expect` have `await` in front of it? Why or why not?

### 6.4 Running tests
Code: [`course/lessons/06-04-running-tests/`](course/lessons/06-04-running-tests/)

Using only `--list`, find out how many tests in the whole project have "menu" in their name, and how many of those would run on Android. Then run just the "shows the sign-in screen" test, on the iPhone only.

### 6.5 Reading a failure
Code: [`course/lessons/06-05-reading-a-failure/`](course/lessons/06-05-reading-a-failure/)

Break the test in a different way: change the test ID `login-submit` to `login-sumbit`. Before you run it, write down which line the failure will point at and what kind of message you expect. Then run it and check your guess.

### 6.6 The HTML report
Code: [`course/lessons/06-06-html-report/`](course/lessons/06-06-html-report/)

Break the wrong-password test instead, run the file, and open the report. Using only the report, answer: which step failed, on which phones, and what the screenshot shows. Then type `s:passed` in the search box and see what it does.

### 6.7 Grouping tests with describe
Code: [`course/lessons/06-07-grouping-with-describe/`](course/lessons/06-07-grouping-with-describe/)

Add a third test to the "Sign in" group: "shows an error for a locked account". It uses a different email, `locked@brewstop.app`, so think first: can it stay in this group as it is? Try moving it into a second `test.describe` group called "Locked account", with its own `beforeEach`, and expect `login-error` to have the text "This account is locked".

## Section 7: Locators

### 7.1 What a locator is
Code: [`course/lessons/07-01-what-a-locator-is/`](course/lessons/07-01-what-a-locator-is/)

Open your first test from section 6. Move the Sign in button's locator into a variable at the top of the test, `const signIn = screen.getByTestId('login-submit');`, and use `signIn` where you tapped. Run it on both phones. It still passes, because writing the locator early did nothing; only the tap looked at the screen.

### 7.2 getByTestId
Code: [`course/lessons/07-02-get-by-test-id/`](course/lessons/07-02-get-by-test-id/)

Extend the test: after adding the chai, choose the Medium size by its test ID, check the price says "$3.00", and tap Add to cart again. Then check that `item-added` says "Added Medium Masala Chai to your cart".

### 7.3 getByRole with a name
Code: [`course/lessons/07-03-get-by-role/`](course/lessons/07-03-get-by-role/)

Sign in by role, then open the Bakery filter by its role and name, and open "Banana Bread" with a pattern that ignores the price. Check that `item-name` says "Banana Bread".

### 7.4 getByText, getByLabel, getByPlaceholder
Code: [`course/lessons/07-04-text-label-placeholder/`](course/lessons/07-04-text-label-placeholder/)

Write a test that types the wrong password and checks, with `getByText`, that "Wrong email or password" is visible. Then change it to check only the word "wrong" with `exact: false`, and run it on both phones.

### 7.5 What each locator reads on iOS and Android
Code: [`course/lessons/07-05-what-locators-read/`](course/lessons/07-05-what-locators-read/)

For each of these, predict whether it finds an element on Android, on iPhone, or both, then check your guesses with the Inspector, two lectures from now: `getByText('Sign in to Brew Stop')`, `getByText('Coffee')` on the menu, `getByLabel('Show Tea')`, and `getByLabel('Espresso, $3.00')`.

### 7.6 Narrowing down: filter, first, nth, chaining
Code: [`course/lessons/07-06-narrowing-down/`](course/lessons/07-06-narrowing-down/)

Sign in, then use `rows.filter({ hasText: 'Mocha' })`. Two rows match: Mocha and Hazelnut Mocha. Add `hasNotText: 'Hazelnut'` to the same filter so only plain Mocha is left, tap it, and check `item-name` says "Mocha".

### 7.7 The Inspector
Code: [`course/lessons/07-07-the-inspector/`](course/lessons/07-07-the-inspector/)

With the Inspector, find locators for the "Add to cart" button, the Tea filter and the third menu row. Then write a test that uses all three, and run it on both phones.

### 7.8 The locator priority, and when an element has no good locator
Code: [`course/lessons/07-08-locator-priority/`](course/lessons/07-08-locator-priority/)

Open the Inspector on the Brew Stop Settings screen. For each element, write down its recommended locator. Find one element with no test ID, and write the one-line request you would send a developer to add one.

## Section 8: Actions and gestures

### 8.1 tap, doubleTap, longPress
Code: [`course/lessons/08-01-tap-and-long-press/`](course/lessons/08-01-tap-and-long-press/)

Long-press the Latte row (`menu-item-5`) to make it a favourite, then search for "latte" in `menu-search`. Check that the row with the label "Latte, $4.00, favorite" is still visible after the search.

### 8.2 fill, clear and masked text
Code: [`course/lessons/08-02-fill-and-clear/`](course/lessons/08-02-fill-and-clear/)

Open `brewstop://settings`. The Display name field (`settings-name`) starts with "Demo". Clear it and check that the Save name button (`settings-save`) is disabled. Then fill it with "Asha" and check that the button is enabled.

### 8.3 Switches: check, uncheck, setChecked
Code: [`course/lessons/08-03-switches/`](course/lessons/08-03-switches/)

Write a test that opens Settings and calls `setChecked` on both switches, using two variables `wantOrderUpdates = false` and `wantMarketing = true`. Then assert both states. Run it twice in a row with `--repeat-each=2` and confirm it passes both times.

### 8.4 Scrolling to an element
Code: [`course/lessons/08-04-scrolling/`](course/lessons/08-04-scrolling/)

Tap the Tea filter (`menu-filter-tea`) and wait for `menu-count` to say "12 items". Then scroll to London Fog, the last tea (`menu-item-112`), tap it, and check that `item-name` says "London Fog".

### 8.5 Swiping
Code: [`course/lessons/08-05-swiping/`](course/lessons/08-05-swiping/)

At the end of the first test, bring Espresso back with `scrollIntoViewIfNeeded({ direction: 'down' })` and expect it to be visible. Add a comment explaining why that is safer than writing `list.swipe({ direction: 'down' })` a fixed number of times.

### 8.6 The keyboard
Code: [`course/lessons/08-06-keyboard/`](course/lessons/08-06-keyboard/)

On the sign-in form (`brewstop://login`), fill the email field, then wait until the keyboard is showing with `expect.poll(() => screen.keyboard.isVisible()).toBe(true)`. Run it on the iPhone simulator with the computer keyboard connected and see what happens. Then explain in a comment why our lecture's test hides the keyboard instead of first waiting for it to appear.

### 8.7 Hardware buttons and Back
Code: [`course/lessons/08-07-hardware-buttons/`](course/lessons/08-07-hardware-buttons/)

Open the Help page with `brewstop://help`. It has a "Back to settings" button with test ID `help-back`, and Android's Back button closes it too. Write a `goBackFromHelp` helper like ours and check that `settings-title` is visible afterwards.

### 8.8 Reading values: getText, getValue, count
Code: [`course/lessons/08-08-reading-values/`](course/lessons/08-08-reading-values/)

On the menu, read the text of `menu-count` once the list has loaded, by waiting for `menu-list` to be visible first. Then tap the Bakery filter (`menu-filter-bakery`) and assert that `menu-count` no longer has the text you read.

### 8.9 Multi-touch and coordinates: the last resort
Code: [`course/lessons/08-09-coordinates-last-resort/`](course/lessons/08-09-coordinates-last-resort/)

Using `boundingBox` and `screen.longPress(x, y, 1000)`, long-press the centre of the Espresso row (`menu-item-1`). Then check that the row with the label "Espresso, $3.00, favorite" is visible. Compare your test with the one-line `longPress` from lecture 8.1, and write down which you would keep.

## Section 9: Assertions and auto-waiting

### 9.1 What an assertion is
Code: [`course/lessons/09-01-what-an-assertion-is/`](course/lessons/09-01-what-an-assertion-is/)

Open the test from lecture 6.2. Delete the last line, the `expect`, and run it with the wrong password. Notice that it passes. Put the line back and run it again with the wrong password. Write one sentence about what changed.

### 9.2 Auto-waiting: why we never write sleep
Code: [`course/lessons/09-02-auto-waiting-no-sleeps/`](course/lessons/09-02-auto-waiting-no-sleeps/)

In the menu, typing in the search field with test ID `menu-search` changes the count line. Write a test that signs in, fills the search field with "latte", and expects `menu-count` to have the text "6 items". Do not use any sleep. Then change "latte" to a word that matches nothing and expect the element `menu-empty` to be visible.

### 9.3 State assertions
Code: [`course/lessons/09-03-state-assertions/`](course/lessons/09-03-state-assertions/)

Open any menu item and check its size buttons. Small should be checked when the screen opens. Tap Large, then expect Large to be checked. Use the test IDs `item-size-small` and `item-size-large`.

### 9.4 Text and value assertions
Code: [`course/lessons/09-04-text-and-value-assertions/`](course/lessons/09-04-text-and-value-assertions/)

Search for "croissant". Check that the count says exactly "2 items". Then open Settings and check that the line with test ID `settings-email` contains "demo@brewstop.app".

### 9.5 not, and the two assertions that pass when nothing is there
Code: [`course/lessons/09-05-not-and-missing-elements/`](course/lessons/09-05-not-and-missing-elements/)

Sign in with `locked@brewstop.app` and the password `coffee123`. Check that `login-error` says "This account is locked" and that `menu-title` is hidden. Then ask yourself: what one line would prove that the hidden check is looking at the right screen?

### 9.6 Counting: toHaveCount
Code: [`course/lessons/09-06-counting-with-tohavecount/`](course/lessons/09-06-counting-with-tohavecount/)

Tap the Bakery filter, `menu-filter-bakery`, and search for "cookie". Expect two rows and the label "2 items". Then search for "croissant" and expect two rows again.

### 9.7 Plain value assertions do not wait
Code: [`course/lessons/09-07-plain-values-do-not-wait/`](course/lessons/09-07-plain-values-do-not-wait/)

Open the Butter Croissant, `menu-item-201`. Read its Small price, tap Medium, wait for the price to change, read it, and check that Medium costs fifty cents more.

### 9.8 expect.poll for anything else
Code: [`course/lessons/09-08-expect-poll/`](course/lessons/09-08-expect-poll/)

Tap the Tea filter, `menu-filter-tea`. Use `expect.poll` with `itemsShown` to check that the number is less than `everything` and greater than zero. Then search for "chai" and poll until it is exactly 1.

### 9.9 Soft assertions
Code: [`course/lessons/09-09-soft-assertions/`](course/lessons/09-09-soft-assertions/)

Open the Latte, `menu-item-5`. With a hard check, make sure `item-name` says "Latte". Then use soft checks for three things: the price says "$4.00", the Small size is checked, and the description contains "latte". Break two of them on purpose and confirm both show up in one run.

## Section 13: Deep links, dialogs, geolocation and app data

### 13.4 Geolocation: test "near me" without leaving your desk
Code: [`course/lessons/13-04-geolocation/`](course/lessons/13-04-geolocation/)

Add a test for Sydney (latitude -33.8688, longitude 151.2093) and expect "Brew Stop Circular Quay". Then write one more test where the listener calls `dialog.dismiss()` and expect the element `stores-denied` to have the text "Location permission denied". Why might that second test fail if you run it after the first one on the same phone?
