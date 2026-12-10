# 14.6 One spec for the web browser and the phone

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: two desks; at one, a web developer runs a quick browser test on a laptop and gets a green tick in two seconds; at the other, a mobile tester waits beside two phones with a stopwatch; both are testing the same help form, and a speech bubble from the web developer says "I already test that page"): "In the last lecture, the web part of our test was really just Playwright. Fill, tap, and a web assertion. And here's a conversation I've had at work. The web team says, we already test that help page, in a browser, in two seconds. The mobile team says, sure, but it lives inside our app. So who's right? Honestly, both. And you don't have to pick."

2 (board metaphor: a recipe card labelled "send feedback" pinned in the middle; on the left it's being cooked in a home kitchen, labelled "browser"; on the right in a food truck, labelled "the app"; same card, two kitchens): "Think of a recipe card. The recipe is the same whether you cook it at home or in a food truck. The kitchen is different: different stove, different door, different way in. But you don't rewrite the recipe for each kitchen. You just carry the card."

3 (diagram that builds: a box in the middle "sendFeedback(page: Page)"; on the left an arrow from "Playwright: page fixture + setContent(help.html)"; on the right an arrow from "Mobilewright: getByWebView().first().page()"; both arrows land on the same box; under the box: fill, fill, click, expect): "So the plan is this. The recipe is one function that takes a page: send feedback. In the browser, Playwright gives it a real browser tab with our help page loaded. On the phone, Mobilewright gives it the page from inside the WebView. The function can't tell the difference, and it doesn't need to. Let me show you this in code."
