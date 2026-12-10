# 30.6 Sauce Labs (watch only)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, info_cards, diagram_moves]

1 (whiteboard story: a big company office; a test lead says 'we already pay for Sauce Labs' while pointing at a contract): "This lecture is a bit different, and I'll tell you why up front. A lot of big companies already pay for Sauce Labs, often for their web testing. So there's a good chance your team lead says: we've got Sauce, use that."

2 (info cards: 'Real devices', 'Android 13 and later', 'Enterprise plan needed for this', 'Watch only for most students'): "Sauce Labs has a Mobilewright driver, and it installs cleanly with Mobilewright 1.0.1. It runs real devices, Android 13 and later on the Android side. But for this, you need Sauce's Enterprise plan. Most students won't have that, so this is a watch-only lecture. If your company has it, you can follow every step."

3 (diagram that builds: 'MW_TARGET=saucelabs' -> 'Pixel, not a foldable, Android 13+' (green) and 'iPhone' (grey, needs IOS_IPA) -> 'Sauce Labs Test Results: video, screenshots, logs'): "The shape is the same as the last two. Our config picks a real Pixel, Android 13 or later, and not a foldable. The iPhone needs a signed app, as always on real devices. And every test shows up on Sauce's test results page with a video. Let's read the code."
