# 17.9 Layer 5: flows (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_comparison, diagram_moves]

1 (whiteboard story: twenty test files about the menu, the cart and settings; every one starts with "fill email, fill password, tap Sign in"; one day the sign-in form breaks; all twenty go red, and the report is a wall of identical sign-in errors that hide the one real bug about the cart): "Here's a trap with flows that catches a lot of teams. Every test needs a signed-in user, so every test signs in through the form. Then one day the sign-in form breaks. And every single test goes red. The report is a wall of sign-in errors, and somewhere in there is the one real bug you actually needed to see."

2 (board comparison, two columns: "Sign in like a customer: through the form" with "for tests ABOUT signing in" and a stopwatch at 6 s; "Start signed in: one deep link" with "for every other test" and a stopwatch at 1 s): "So our flows give you two ways in. Sign in through the form, exactly like a customer. That's for tests that are about signing in. And start signed in, with one deep link that skips the form. That's for everything else. It's faster, and when the form breaks, only the sign-in tests fail."

3 (whiteboard: a flow box holding a clipboard "sets up: signed in, cart filled"; a test box holding a magnifying glass "checks: total, order number"; a red arrow tries to move the magnifying glass into the flow and is crossed out): "And there's a second trap. Flows are so handy that people start checking things inside them. Sign in, and expect the welcome message, right there in the flow. Now every test that signs in is secretly testing the welcome message too, and nobody can see it in the report. So our flows set up, and only tests check."

4 (diagram that moves: the building's fifth floor, "flows", with two boxes, "AuthFlow" and "OrderFlow"; arrows down to screens and to utils (navigator, links) and data; above, tests calling "auth.startSignedIn()" and "order.startWithCart([...])"; a red cross over an "expect" trying to sneak into the flows floor): "That's the fifth floor: flows. Two of them, auth and order. They use screens, links and data from the floors below, and every method gets the app into a state for a test. And like screens, they never assert. Let me show you this in code."
