# 13.6 Rotation (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a customer on a train turns the phone sideways to type a long search; the search box slides off the edge of the screen and the "6 items" line disappears; a one-star review: "can't search sideways"): "In the last lecture we reset the app's data. Today, something every phone does a hundred times a day: it turns sideways. A customer on a train turns the phone to type more comfortably, and the search box slides off the edge of the screen. Nobody tested landscape, because nobody on the team ever holds the test phone sideways."

2 (board metaphor: a picture frame on a wall being turned from tall to wide; a good frame's photo rearranges to fit, a bad frame's photo gets cut off on both sides): "It's like hanging a picture frame. Turn a good one on its side, and the picture still fits. Turn a bad one, and half the picture's cut off. You only find out which one you've got by actually turning it."

3 (diagram that builds: a phone in portrait with a curved arrow to the same phone in landscape; labels "device.setOrientation('landscape')" on the arrow and "device.getOrientation()" reading back "landscape"; then a second curved arrow back to portrait labelled "afterEach"): "Mobilewright turns the phone for us. Set orientation, landscape or portrait. Get orientation reads back which way it is. And just like the fake location two lectures ago, the orientation belongs to the phone, not the app. It stays sideways after the test unless we turn it back."

4 (spotlight: the menu in landscape with the search box and the line "6 items" circled, and a small note "check what the customer needs, not the pixels"): "Our test won't judge how the layout looks. It checks what the customer on the train needs: can I still search, and do I still get my results. Let me show you this in code."
