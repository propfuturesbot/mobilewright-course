# 18.7 Deep link tests

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a marketing email on a laptop, "Try our new Masala Chai, tap here"; a customer taps the link on her phone; the phone opens Brew Stop but on the wrong screen, or a blank screen; a second frame: the link opens a completely different app with a similar icon): "Marketing sends an email: try our new masala chai, tap here. Thousands of people tap. And the link opens the app on a blank screen. Or worse, it opens some other app that also claimed the brewstop link. The campaign is wasted, and nobody in the team notices for a week."

2 (board metaphor: a hotel key card; the card opens room 101 directly, without going through reception; a second card fills a minibar; a third card is tried in the door of a different hotel next door, and the door must NOT open): "A deep link is like a hotel key card. It takes you straight to one room, no reception, no corridors. So you test the card the way the hotel would. Does it open room one oh one? Does the minibar card actually fill the minibar? And does it open our hotel, not the one next door?"

3 (whiteboard map: the deep links used throughout section 18 drawn as shortcuts: "login?as=demo" straight to the menu, "cart?add=1,201" straight to a full cart; a label: "half the suite starts here"): "And here's something we haven't said out loud yet. We've used deep links all section as shortcuts. Start signed in is a deep link. Start with cart is a deep link. So if the links break, it's not one feature that's gone. Half our suite falls over with them."

4 (labelled diagram that builds: src/utils/deeplinks.ts drawn as a key rack with links.item(id), links.cart([...]), links.menu; three arrows to three test boxes: "a link opens one drink", "a link fills the cart (@smoke)", "the link opens our app, not another one"; along each arrow a small gatekeeper labelled "navigator.open" holding an iPhone prompt "Open in 'Brew Stop'?"): "So the navigation folder has three tests, one for each question. Every link comes from one file, deeplinks dot T S. And every link is opened the same way, through navigator, which answers the iPhone's Open in Brew Stop prompt for us. Let's look at the code."
