motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, info_cards]

1 (whiteboard: the watching waiter from the last lecture nods; the board turns into a phone's sign-in form with an empty email and password and a bright 'Sign in' button): "So now we know assertions wait. Let's look at the simplest family of them. The ones that ask a yes or no question about an element. And here's a bug that shows why you need them."

2 (whiteboard story: a sign-in form with an empty password field and a bright, enabled Sign in button; a user taps it, nothing happens, a thought bubble 'is it frozen?'; beside it a row of green ticks from tests that always fill both fields first): "A developer changes the sign-in form. Now the Sign in button is switched on, even when the password field is empty. People tap it, nothing happens, and they think the app's frozen. But every test that signs in still passes. Because those tests always fill both fields first. Nothing checked the button while the form was empty."

3 (board metaphor: a car dashboard with a row of warning lights, handbrake, seat belt, fuel; each simply lit or dark; a driver glancing at them before pulling away): "Think of the dashboard in a car. Before you drive, you glance at the lights. Handbrake on. Seat belt off. Each light is just on or off. You don't read a paragraph. State assertions are those lights."

4 (info cards, appearing in pairs: 'toBeVisible / toBeHidden: can the user see it?', 'toBeEnabled / toBeDisabled: can the user press it?', 'toBeChecked: is it switched on?'): "Can I see it? That's to be visible and to be hidden. Can I press it? To be enabled and to be disabled. Is it switched on? To be checked. Let's put all five on the sign-in form and the Settings screen."
