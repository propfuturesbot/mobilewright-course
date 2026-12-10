# 26.3 One test, end to end

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard: the layer map from 26.2 pinned on a wall, neat and complete; the new joiner looks at it and scratches their head, with a thought bubble: "but what actually happens when I run a test?"): "We've got the layer map now, and it's a good map. But it's a map of a city at rest. It shows the floors. It doesn't show anybody walking between them. And the question you'll get asked on day two is: what actually happens when a test runs?"

2 (board metaphor: a parcel tracking page with steps: "picked up", "sorting centre", "out for delivery", "delivered", each with a place and a time): "Think about tracking a parcel. You don't need to understand the whole postal service. You follow one parcel: picked up here, sorted there, out for delivery, delivered. Follow one parcel, and you understand the whole route."

3 (diagram that builds from top to bottom: "order.spec.ts" -> "fixtures" -> "OrderFlow" -> "Navigator" -> "CartScreen" -> a phone with a finger tapping a plus button): "So we'll do that with one test. We start at the test line, and follow every call: the fixture that built the object, the flow, the screen object, the locator, the test ID, and finally the button in the app's own source code. A real tap on a real phone."

4 (whiteboard: a single test name on a card, "changing the quantity changes the total", and a pin going into it): "I'll pick the test for the agent, because a short one teaches more. It's the test that changes the quantity in the cart. It touches a fixture, a flow, a util, a screen object and the data. Let's ask Claude Code to trace it."
