motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison]

1 (whiteboard: the coffee tray from the last lecture; the counted cups turn into two price tags, '$4.00' small and '$5.00' large, with a minus sign between them): "Every assertion we've written so far looked at the screen, and waited for it. But some checks can't be written that way. Some checks need arithmetic."

2 (whiteboard story: a café rule card 'Large = Small + $1'; a long list of drinks with prices; a tester shaking their head at hard-coding every price, then writing 'read small, read large, subtract'): "Brew Stop has a rule. A Large drink costs exactly one dollar more than a Small. Nobody wants to write that test with a fixed price for every drink. You want to read the two prices, do the sum, and check the difference. That means reading values off the screen. And reading is where a very common bug hides."

3 (board metaphor: a kettle being switched on; a hand snaps a photo of it, cold water in the photo; the photo is pinned to a wall and stays cold while the real kettle starts to steam in the background): "Think of a kettle. If you take a photo of it the moment you switch it on, the photo shows cold water. You can look at that photo for an hour, and it will never boil. Reading a value from the screen is taking a photo. An assertion on the screen is watching the kettle."

4 (comparison, two columns: 'await expect(locator).toHaveText(...): watches the screen, retries' and 'expect(value).toBe(...): checks the photo once, instantly, no await'; an arrow between them labelled 'wait, then read, then check'): "So once you've got a photo, nothing you do to it will wait for the water. The trick is to watch first, then take the photo, then check it. Let me show you the bug, and the fix, in code."
