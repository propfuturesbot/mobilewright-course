# 13.7 Foldable devices (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, diagram_moves, spotlight]

1 (board metaphor: a paper map being folded and unfolded on a café table; folded, it shows one neighbourhood; unfolded, the whole city; the café's name stays visible in both): "Last lecture, we turned the phone sideways. A foldable goes further. Think of a paper map. Folded, it shows one neighbourhood. Unfolded, the whole city. Same map, very different amount of room. And the app has to work in both, because people fold and unfold in the middle of whatever they're doing."

2 (diagram that builds: a foldable phone at three hinge positions with labels "folded (0°)", "half-open (90°)", "open (180°)", and a small "or any angle 0 to 180"; above them "device.setFoldState(...)"; next to the folded and open phones, a ruler showing screen width, narrow and wide): "Mobilewright can move the hinge for you. Set fold state takes folded, half open, open, or any angle from zero to one hundred and eighty. It works on foldable emulators, and the documentation says foldable iOS simulators too. And like orientation, the hinge stays where you leave it, so we put it back in an after each."

3 (spotlight on one honest sticky note on the course's laptop: "Pixel 8 and iPhone 18 Pro: neither one folds"; an arrow to "boot a foldable emulator by hand, then FOLDABLE=1"): "Here's the honest part. The two phones we've used all course don't fold. So this test needs a foldable Android emulator, booted by hand, and it's switched off unless you ask for it. That way it never blocks the rest of the suite."

4 (spotlight: two rulers side by side, "folded: narrow" and "open: wide", and a tick between them labelled "the fold really happened"): "And we won't just fold and hope. We'll measure the screen folded and open, and check it really got wider, before we check the app. Let me show you this in code."
