# 13.5 App data and first-launch screens (opener)

motioncraft_preset: isometric-diorama
guaranteed_scenes: [board_narrative_scene, board_metaphor, isometric_scene, board_comparison]

1 (whiteboard story: a brand-new user opens the app for the first time and sees a friendly welcome banner and, later, a location prompt; a tester's phone, used a thousand times, shows neither; a speech bubble from the tester: "what welcome banner?"): "In the last lecture, the phone remembered that we'd said yes to location. And that's the problem with testing first-time things. A brand-new customer sees a welcome banner and a permission prompt. Your test phone has seen them a thousand times. It never shows them again, so you never test them, and the day they break, only your new customers find out."

2 (board metaphor: a hotel room being reset for a new guest: sheets changed, minibar restocked, the welcome card put back on the pillow, the previous guest's note thrown away): "Back to the hotel one last time. Between guests, housekeeping doesn't just tidy up. They reset the room completely: fresh sheets, the minibar restocked, and the welcome card back on the pillow. The next guest gets the first-night experience, even though the room's been used a hundred times."

3 (isometric scene: a phone cut away in layers: the app's code at the bottom ("installed app: stays"), above it a drawer labelled "app data: welcome seen, remembered user", and beside it a separate drawer labelled "permissions: location allowed"; a broom labelled clearData() sweeps both drawers, leaving the code layer untouched): "app dot clear data is housekeeping for the app. It wipes everything the app has saved, like welcome seen and the remembered user, and on Android and iPhone simulators it resets the app's permissions too. The app itself stays installed. It's stopped, and the next launch is a true first launch."

4 (board comparison, three columns: "Android emulator: works", "iPhone simulator: works", "real iPhone: throws an error" with a red stop sign; under the third, "skip the test there"): "And one limit you must plan for. On a real iPhone, clear data doesn't work. It throws. Apple doesn't allow it. So first-launch tests skip themselves on real iPhones, with a reason, instead of failing. Let me show you this in code."
