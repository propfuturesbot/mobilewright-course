motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison]

1 (whiteboard: the barista's cups from the last lecture slide away; a sign-in form appears with an empty space where an error message would go): "So far, every check has been about something that's there. A title, a price, a switch. But tests often need the opposite. There should be no error here. And that's where a sneaky trap lives."

2 (whiteboard story: a calendar with a year of green ticks next to a line of code checking 'login-eror' is hidden; a magnifying glass finds the typo 'eror' with one r; the element it was meant to check is drawn as a ghost outline that never existed): "Here's a test that's been green for a year. It checks that no error shows on the sign-in screen. Then one day someone notices the test ID has a typo in it. The test was looking for an element that never existed. And it is not there was always true. For a whole year, that line checked nothing."

3 (board metaphor: a person sent to check a living room says 'nobody there' with a thumbs up; the camera pulls back to show they're standing in the wrong house, with a different front door number): "Imagine I send you to check that nobody's in my living room. You come back and say, nobody there. Good news. But what if you went to the wrong house? Nobody in the room is still true. That's how hidden works in a test. It passes when the element is there but hidden. And it passes when the element isn't there at all."

4 (comparison: two columns, 'passes when nothing is there: toBeHidden, not.toBeVisible' and 'fails when nothing is there: everything else, even with not'; a small house icon with a tick labelled 'prove you're in the right house first'): "Only two assertions behave like that. To be hidden, and not to be visible. Every other one needs the element to exist. So the fix is simple. Before you say nothing is here, prove you're in the right house. Let's write it."
