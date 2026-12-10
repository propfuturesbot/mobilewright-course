# 7.1 What a locator is

- **Section:** 7 Locators
- **Type:** concept
- **Length:** 4 min
- **Goal:** Explain what a locator is, when it actually looks at the phone, and why it never goes stale.
- **Analogy:** A locator is a delivery address, not a photo of the front door: the driver reads it and finds the house fresh on every trip.
- **Mobilewright:** 1.0.1
- **Device-verified:** no

## Hook
**SAY:** You write a test. Line one finds the Sign in button. Line five taps it. In between, the app redraws the whole screen, because the user typed into a field. In some test tools, line five now fails with an error like "element is stale". The button is right there on the screen, and the test says it is gone. In Mobilewright that error does not exist. This short lecture explains why.

## Slide 1: An address, not a photo
- **Image:** A delivery driver on a quiet street at dawn, holding a parcel and looking up at a row of brightly painted front doors.
**SAY:** Think about a delivery driver. You don't give the driver a photo of your front door. Doors get painted. You give an address. Every time the driver comes, they read the address and find the house again. A locator is that address. It is a description of how to find an element. It is not the element itself.

## Slide 2: Writing a locator does not touch the phone
- **Image:** A hand holding a pen over a blank paper parcel label at a kitchen table, with the parcel still open and empty beside it.
**SAY:** When you write `screen.getByTestId('login-submit')`, nothing happens on the phone. No search, no waiting. You have only written down the address. You can store it in a variable at the top of a test and use it ten lines later. That is cheap and safe.

**SAY:** The search happens when you use the locator. When you call `tap`, or `fill`, or put it inside `expect`, Mobilewright reads the screen of the phone, right now, and looks for an element that matches your description.

## Slide 3: Looked up fresh, every single time
- **Image:** The same delivery driver at the same front door, now with a freshly painted door and a new doormat, knocking with a parcel.
**SAY:** Here is the important part. Every time you use a locator, it reads the screen again. If you tap the same locator twice, it looks twice. If an assertion retries for three seconds, it reads the screen on every retry. So when the app redraws, or a list reloads, or the user goes to another screen and comes back, the locator still works. It finds whatever matches now. That is why a locator never goes stale.

**SAY:** It is also why waiting works. The action keeps looking until the element is there, visible, switched on, and not moving. You saw that in your first test.

## Slide 4: One description, two phones
- **Image:** An iPhone and an Android phone lying side by side on a wooden cafe counter, both showing the same coffee app screen.
**SAY:** An iPhone and an Android phone describe their screens in different ways. They use different names for the same things. A good locator describes the element in words that both phones understand. That is why most of this section is about choosing the right kind of description, so one test runs on both phones without changes.

## Slide 5: Be specific, because the first match wins
- **Image:** A row of identical red mailboxes along a country road, with a driver's hand reaching toward the first one.
**SAY:** One more thing to know from day one. If your description matches more than one element, Mobilewright does not stop and complain. An action uses the first match on the screen. That can be the wrong one, and the test carries on anyway. So a good locator is not just correct. It is specific enough to match exactly one element. Later in this section we will learn how to narrow a description down when it matches many.

## Remember
- A locator is a description of how to find an element, not the element itself.
- Writing a locator does nothing on the phone. Using it reads the screen.
- It is looked up fresh every time, so it never goes stale.
- If it matches several elements, actions use the first one, so make it specific.

## Exercise
Open your first test from section 6. Move the Sign in button's locator into a variable at the top of the test, `const signIn = screen.getByTestId('login-submit');`, and use `signIn` where you tapped. Run it on both phones. It still passes, because writing the locator early did nothing; only the tap looked at the screen.
