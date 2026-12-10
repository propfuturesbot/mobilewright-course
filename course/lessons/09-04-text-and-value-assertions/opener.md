motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_metaphor, info_cards]

1 (whiteboard: the dashboard lights from the last lecture switch off one by one, and lines of text appear on a phone screen instead): "Last time, our checks were yes or no. Visible, enabled, checked. But a lot of what matters on a screen is words. A price, an error message, a greeting. And words are where tests get either too fussy, or not fussy enough."

2 (whiteboard story: a message 'Nothing matches your search' is changed by a designer to 'Nothing Matches Your Search'; twelve red crosses appear in a test report; on the other side, a price '$4.00' wrongly shows '$40.00' while a test that only checks 'some text is there' shows a green tick): "Here's the too fussy kind. A designer changes Nothing matches your search to Nothing Matches Your Search, with capitals. Twelve tests go red. Nothing is broken. The app works exactly as before. And here's the not fussy enough kind. A test that only checks some text is there lets a wrong price slip straight through."

3 (board metaphor: a barista calling out names at a coffee counter; one cup reads 'Sam Lee' and a customer 'Sam Lim' is waved away; a quiet café where just 'Sam' is called; a cup with 'SAM' in capitals and a shrug): "So picture a barista calling out orders. For a coffee order, the full name has to match. Sam Lee is not Sam Lim. When the café's quiet, just Sam is enough. And nobody cares whether the name on the cup was written in capitals."

4 (info cards: 'toHaveText: the whole text', 'toContainText: part of it', 'a /pattern/: when the exact value isn't the point', 'ignoreCase: true', 'toHaveValue: what's typed in a field'): "We've got an assertion for each of those. The whole text, part of the text, a pattern, and the same with capitals ignored. Plus one for what's typed inside a field. Text checks should be as strict as the user, and no stricter. Let's see them in code."
