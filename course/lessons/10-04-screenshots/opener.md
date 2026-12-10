# 10.4 Screenshots: opener

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a chat message from a developer, "Cart test failed on CI. What did the screen look like?", and a tester shrugging at a wall of red log text): "Here's a message every tester gets sooner or later. Your cart test failed last night on the build server. What was on the screen? And all you have is a line of red text. Expected five dollars, received something else. But what was actually on the phone?"

2 (whiteboard metaphor: a car dashboard camera; a small crash, and the camera's last frame pinned to a board as evidence): "Think of the camera on a car's dashboard. Nobody watches its footage on a normal drive. But when something goes wrong, that last picture is the first thing everybody wants to see. A screenshot does the same job for a test."

3 (diagram that builds: a phone in the middle; arrow one to a full-screen picture labelled "screen.screenshot()"; arrow two to a small cropped picture of a price labelled "locator.screenshot()"; arrow three, dashed, to a report page labelled "on failure, by itself"): "Mobilewright gives you three ways to get one. A picture of the whole screen, when you ask for it. A picture of just one element, like the total, when you ask for it. And one you never ask for: when a test fails, Mobilewright takes a picture of the phone and attaches it to the report, all by itself."

4 (the three pictures land in two places: a folder icon "test-results" and a report page "HTML report"): "And there are two places for your own pictures to go. A file in the test's output folder, or straight into the HTML report, next to the steps. We'll do both."

5 (the cart screen with $5.00 highlighted, a camera shutter animation): "We'll use the cart, with two items in it. Let's see it in code."
