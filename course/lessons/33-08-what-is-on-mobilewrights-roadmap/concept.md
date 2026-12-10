# 33.8 What is on Mobilewright's roadmap

motioncraft_preset: highlighter
guaranteed_scenes: [board_metaphor, info_cards, board_comparison, board_narrative_scene]

1 (whiteboard metaphor: a restaurant menu with a section 'Coming soon' greyed out, and a customer trying to order from it): "Ever tried to order something from the 'coming soon' part of a menu? You can't. It's a promise, not a dish. Software roadmaps are the same, and this lecture is about reading one without ordering from the wrong section."

2 (highlighter over a document titled 'ROADMAP.md' in Mobilewright's GitHub repository, three headings: 'Done', 'In progress', 'Planned'): "Mobilewright keeps its roadmap in a file called roadmap dot M D, in its GitHub repository. The README links to it. It splits features into three groups. Done, in progress, and planned. Everything I say here comes from that file, and you should check it yourself, because it changes."

3 (info cards, a row of ticked cards: 'Android and iOS', 'test framework', 'parallel workers and sharding', 'reporters', 'WebView support', 'Flutter support', 'Inspector', 'Codegen'): "First, what it lists as done. Android and iOS support, the test framework, parallel workers and sharding, reporters, locators and assertions, app lifecycle and device control, video recording, WebViews, Flutter, multi-project config, the Inspector and Codegen. You've used most of these in this course. Done means shipped."

4 (info cards, two cards with a half-filled circle: 'Crashes', 'Disable Animations'): "In progress, when I last checked: two items. Crashes, and disabling animations. That second one matters for flakiness, because animations are one of the causes we hunted in section 15. But in progress is still not shipped."

5 (info cards, a grid of grey cards: 'Device Logs', 'Tracing', 'Network Capture', 'Network Interception', 'Biometrics', 'Push Notifications', 'Visual Screenshot Comparison', 'Camera & Photo Injection', 'Kotlin Multiplatform', 'Additional Cloud Providers'): "And planned. A long list. Device logs, tracing, network capture and interception, network conditions, GPS route replay, device settings and time zones, biometrics, push notifications, visual screenshot comparison, camera and photo injection, Kotlin Multiplatform, and more cloud providers. If you've used Playwright on the web, you'll recognise a few of those, like tracing and network interception. On mobile, today, they're plans."

6 (board comparison: left 'roadmap: planned', right 'changelog: released in 1.0.2'; an arrow from left to right labelled 'only when it ships'): "So here's the rule. A feature on a roadmap is not a feature. Don't design your framework around it, and don't promise it to your team. The place that tells you something shipped is the changelog, the release notes for a version. When a planned item moves to the changelog, then it's real."

7 (whiteboard: a calendar page with a small note 'new lecture added' stapled on): "And here's my promise for this course. When one of these features ships in a release, I'll test it on the same two phones, and add a lecture for it. You won't have to work out on your own how network interception fits into the framework you've built here."

8 (whiteboard: a team meeting; a manager asks 'can Mobilewright do X?'; the tester answers 'it's planned, not shipped. Here's what we do today'): "And when someone at work asks, can Mobilewright do this? Give the honest answer. It's on the roadmap, it's not released, and here's how we handle it today. That's a much better answer than yes, it will soon."

9 (whiteboard: today's workarounds as small cards: "network: a test server or a deep link", "visual checks: screenshots by a person", "logs: adb logcat and the simulator log"): "So what do you do today, for the things that are only planned? You work around them, and say so. No network interception: start the app in the state you need with a deep link, or point it at a test server. No visual comparison: keep screenshots in the report and let a person look. No device logs in the report: read them from the device tools when you debug. Honest workarounds beat waiting."

10 (sticky notes titled 'Remember', three notes): "So, to remember. The roadmap lists done, in progress and planned, and only done is real. The changelog is what tells you a feature shipped, in which version. And when a planned feature lands, this course gets a new lecture for it."

11 (whiteboard: a stack of release notes and a coffee cup): "In the next and final lecture: how to keep your skills current. The changelog, the course updates, and where to ask questions."
