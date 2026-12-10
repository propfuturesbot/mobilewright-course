motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

# 7.3 getByRole with a name (opener, about 95 s)

1 (whiteboard story: a tester at a new job opens an app's code; every element is blank where a test ID should be; a calendar with "developers: next month" circled): "Test IDs are the best address there is. But here's the situation you'll meet sooner or later. You join a new team, and the app you have to test was built two years ago. Nobody added test IDs. And you can't wait a month for the developers."

2 (whiteboard: a person with earbuds, eyes closed, touching a phone; a speech bubble from the phone: "Sign in, button"): "But think about this. Someone who's blind can still use that app. When they touch the Sign in button, their phone reads out: Sign in, button. And if a screen reader can find that button, so can your test."

3 (whiteboard metaphor: a hotel front desk; a guest says "the room called Garden Suite"; behind the desk, a board of room keys, one key tagged "kind: room, name: Garden Suite"): "Picture checking into a hotel. You don't ask for the fourth door on the left. You ask for the room called Garden Suite. And that's two parts: what kind of thing it is, a room, and its name. Get by role works exactly the same way."

4 (labeled diagram that builds: `getByRole('button', { name: 'Sign in' })`; the first argument labelled "role: what kind of thing", the name labelled "what a screen reader says"; below, three role chips: button, textfield, switch): "The role is the kind of thing: a button, a text field, a switch. The name is what it's called, which is usually what the screen reader says. Today we'll sign in, open a tea, and flip a switch, all by role and name. And we'll hit the one trap that catches everyone. Let me show you this in code."
