# 30.11 Choosing a provider

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_comparison, info_cards, board_steps_timeline]

1 (whiteboard story: a team lead at a whiteboard with five provider names and question marks, a tester next to them holding a laptop): "We've now seen every provider this repo knows about. Some we ran, one we watched, two we couldn't even install. So here's the question you'll actually get at work: which one should we use? And I want to give you a way to answer that, rather than an answer, because the right one depends on your team."

2 (whiteboard metaphor: changing the SIM card again; the phone and the tests stay the same; only the network changes, with three different SIM cards on the table): "Remember the SIM card. The tests don't change, and neither does the framework. So choosing a provider isn't a big, scary rewrite. It's picking a network. And you can change your mind later, by changing one setting. That takes a lot of pressure off the decision."

3 (info cards appearing one by one: 'Devices', 'Plan', 'Features', 'Price', 'Driver support', 'What you already pay for'): "So what do you compare? Six things. Devices, plan, features, price, driver support, and the one people forget: what your company already pays for. Let's go through them quickly."

4 (board comparison: a phone list with ticks against a short list titled 'our customers use'): "Devices first. Get your app's analytics and list the phones your customers actually use. Then check each provider has them, real or virtual. And ask the iPhone question from lecture 30.3. Do you need real iPhones? Then you need a signed app. Are simulators enough for now? Then TestingBot covers both platforms with what's already in this repo."

5 (sticky notes: 'plan: how many phones at once?', 'features: geolocation, web views, clearing app data, tunnels'): "Then plan and features. How many phones can run at once on the plan you'd buy, because that's your M W underscore workers. Some drivers need a specific plan, like Sauce Labs needing Enterprise for this. And check the features your tests use: geolocation, web views, clearing app data, tunnels. When a provider can't do something, Mobilewright raises an unsupported error, and you skip that test for that target. You don't delete it."

6 (whiteboard: a coin stack and a clock; a note 'prices change, check on the day'): "Price. I'm not going to quote numbers, because they change, and plans differ by team size. Compare the price per parallel phone, and the minutes you'll really use. A free trial is the cheapest way to find out how your suite behaves on their phones."

7 (diagram: a package box labelled 'driver' with a version tag, plugged into 'Mobilewright 1.0.1'; a second box with a red cross labelled 'peer: below 0.1.0'): "Driver support is the one that's specific to Mobilewright. A provider is only useful if its driver supports your Mobilewright version. Run npm view, the driver's name, peer dependencies, before you plan around it. We saw two that don't today. That will change, and that one command tells you when."

8 (whiteboard story: an invoice on the desk from a provider the company already uses for web testing): "And the last one is often the deciding one. Ask what the company already pays for. If the web team already has an account with one of these providers, and its Mobilewright driver works, the cheapest new provider is the one you don't have to buy."

9 (steps timeline: 'list devices' -> 'check driver peer' -> 'free trial: run @smoke' -> 'check the dashboard video' -> 'decide'): "So here's a simple way to decide. List the devices. Check the driver's peer dependency. Take a trial and run our smoke tests with M W underscore target. Watch the videos in their dashboard, and look at how long the run took. Then decide, with real numbers from your own suite."

10 (sticky notes, a Remember board with three notes): "To remember. Choosing a provider is choosing a network, not rewriting tests. Compare devices, plan, features, price, driver support, and what you already pay for. And always check the driver's peer dependency before you plan around it."

11 (whiteboard: a car dashboard with six gauges): "We've got tests running locally, in CI and in the cloud. Next, we make the results easy for the whole team to see. Section 31 starts with the built-in reporters: list, H T M L and J unit, and what each one is for."
