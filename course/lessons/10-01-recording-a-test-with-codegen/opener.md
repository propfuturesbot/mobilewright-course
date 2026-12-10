# 10.1 Recording a test with Codegen: opener

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves, info_cards]

1 (whiteboard story: a tester at a desk, phone in one hand, a long checklist on the screen: "Sign in, open Latte, choose Large, add to cart, open cart". Beside it, a code editor that's empty, with a blinking cursor): "Welcome to section ten. Here's a situation you'll meet on day one of any mobile job. Someone hands you a flow: sign in, open a Latte, pick Large, add it, open the cart. You know exactly what to tap. But turning those taps into code means looking up every test ID, one at a time, before you've written a single useful line."

2 (whiteboard metaphor: an old dictation machine with a cassette, a person speaking into it, and a typed page coming out word for word, including an "um" and a crossed-out repeat): "So here's the idea. Think of a dictation machine. You talk, and it types out every word you said. Exactly what you said, including the bits you didn't mean. You still have to edit that page before anyone reads it. But you didn't start from a blank sheet."

3 (diagram that builds left to right: a browser window labelled "Codegen", an arrow to a phone labelled "the real phone", an arrow back to the browser, and a code panel where one line appears: "await screen.getByTestId('item-add').tap();"): "Mobilewright's dictation machine is called Codegen. It opens in your browser, with a live picture of your phone. You click on the picture, Codegen taps the real phone for you, and it writes down one line of test code for that tap. Click, tap, one line. Over and over."

4 (the same diagram, the code line zooms in; two labels pop in pointing at it: "best locator it can find" on getByTestId('item-add'), "the action you did" on .tap()): "And notice what it writes. Not 'tap at this spot on the glass'. It looks at the element you clicked and picks the best locator it can find, a test ID first, in the same order we learned with the Inspector in section seven."

5 (info cards, three cards slide in: "It writes: what you did", "It doesn't write: what you expected", "It doesn't write: why"): "But a dictation machine only records what you did. It doesn't know what you expected to happen, and it doesn't know why. That part is still your job, and that's what the next three lectures are about."

6 (the browser and the phone side by side, a red Record dot pulsing in the corner): "So let's record one. I'll start Codegen, and we'll tap through the latte order together. Let me show you."
