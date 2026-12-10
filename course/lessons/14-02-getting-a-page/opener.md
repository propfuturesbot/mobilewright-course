# 14.2 Getting a page: getByWebView().page()

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a tester at a desk; on the phone in front of her, the Help screen; she writes `screen.getByTestId('fb-name')` and a red cross appears over the name field inside the web page; a speech bubble: "but it's right there!"): "In the last lecture, we saw that the Help screen in Brew Stop is really a web page inside the app. Now picture the first thing most people try. You want the name field, so you write get by test ID, fb name. You run it. And it fails. No matching element. But you can see the field, right there on the phone. So what's going on?"

2 (board metaphor: the shopping centre again; a shopper with the centre map stands at the door of the Help shop; a shop assistant at the door hands her a small booklet labelled "floor plan"): "Remember the shop inside the shopping centre. The centre's map gets you to the door, but not to the shelves. So first, you walk to the door. Then someone hands you the shop's own floor plan. In Mobilewright, walking to the door is get by WebView. And the floor plan is the page."

3 (diagram that builds, three boxes left to right with arrows: "screen" -> "getByWebView().first()" -> ".page()" -> a fourth box "page: Playwright-style"; under the second box a small note: "finds the WebView in the native tree"; under the third: "connects to the page inside it"): "So there are two steps. Get by WebView finds the WebView itself, using the native tree, the same way every other locator does. Then page connects to the web page inside it, and hands you back something that behaves like Playwright's page. And from that moment on, you're speaking web."

4 (spotlight on two cards side by side: `getByWebView({ testId: 'help-webview' })` with an iPhone icon and a question mark, and `getByWebView().first()` with both phone icons and a tick): "Now, the docs show you can pick a WebView by its test ID. Our app even gives it one: help webview. But when I built this course, that found nothing on Android. We'll see exactly why in a minute. So the line we'll actually use is get by WebView, first. Let me show you this in code."
