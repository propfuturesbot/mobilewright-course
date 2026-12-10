# 11.6 When a test must differ by platform: opener

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison]

1 (whiteboard story: a test file with "if (platform === 'ios')" sprinkled in five different places, each in a different test, a little red flag on each; a developer squinting at it): "Sooner or later, the two phones really are different. The iPhone asks before it opens a link. Android has a Back button, the iPhone doesn't. And the quick fix is an if, right there in the test. Then another if, in the next test. Six months later, the platform checks are everywhere, and nobody can read a test without asking: which phone is this line for?"

2 (whiteboard metaphor: a travel adapter; one laptop charger, and a little adapter that changes shape for a UK socket or a US socket; the laptop never changes): "Think of a travel adapter. Your laptop charger is the same in every country. You don't rewire the charger for London and again for New York. You carry one small adapter, and the adapter is the only thing that knows what the socket looks like."

3 (comparison board: left "ifs in every test" with five small tests each with a red if; right "one helper" with five clean tests and one box labelled "openLink(): knows the iPhone asks"): "In a test suite, the adapter is a helper function. The tests stay the same on both phones. The helper is the one place that knows what's different. Change the platform rule, and you change one function."

4 (a sixth test card that doesn't fit any socket at all, stamped "skipped: iPhones have no Back button"): "And sometimes there's nothing to adapt. A test about Android's Back button simply doesn't apply to an iPhone. Then the honest answer isn't an if. It's a skip, with a reason the report can show."

5 (the platform name appears as a small label on each phone: "ios", "android"): "To do either, a test has to know which phone it's on. Mobilewright tells it. Let's see it in code."
