# 19.5 A reviewed exception

motioncraft_preset: highlighter
guaranteed_scenes: [board_metaphor, board_narrative_scene, board_labeled_diagram]

1 (board metaphor: a "No parking" sign outside a building; an ambulance parked under it with its lights on; a traffic warden walking past and nodding, because a note on the windscreen says "Emergency call, flat 4B"): "Every good rule has the odd exception. No parking means no parking, but nobody tickets the ambulance. What matters is that the exception is visible, it's for one specific case, and anybody walking past can see why it's there."

2 (whiteboard story: two ways of handling an annoying rule; on the left, someone quietly edits the rule checker to skip a whole folder, and the rule vanishes for everyone; on the right, someone writes a short note on one line of code, and a reviewer reads it and nods): "In code, there are two ways to deal with a rule that's wrong for one line. The quiet way: switch the rule off, or bend the code until the checker stops noticing. Now nobody knows. The honest way: mark that one line, say which rule, and say why, where a reviewer will read it."

3 (whiteboard: an iPhone showing iOS's own "Save Password?" sheet with a "Not Now" button; a label pointing at the button: "drawn by iOS, not by Brew Stop: no test ID, ever"): "Our case is a real one. Remember the iPhone's Save Password sheet from section 15? It's drawn by iOS itself, not by our app. Its Not Now button can never have a test ID, because we don't own it. So a rule that says find everything by test ID simply can't be followed there."

4 (labelled diagram: a single line of code with a trailing comment, broken into labelled parts: "// framework-allow" -> "the marker the checker looks for", "T2" -> "exactly one rule", ": iOS sheet, no test ID" -> "the reason, for people"; below: "one rule, one line"): "Our framework has the honest way built in. A comment on the line itself: framework allow, the rule's id, a colon, and the reason. It switches off one rule, on one line, and nothing else. Let me show you a real case where we need it."
