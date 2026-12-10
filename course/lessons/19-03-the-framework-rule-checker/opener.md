# 19.3 The framework rule checker

motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a test file in an editor with "await new Promise(r => setTimeout(r, 2000))" in it; a green tick from TypeScript next to it; a puzzled face: "it compiles?"): "TypeScript caught our broken rename. But show it a test with a two-second sleep in it, and it's perfectly happy. A sleep is valid TypeScript. So is a test that finds its own elements, or one with no tag. They compile fine. They just break our rules."

2 (board metaphor: a building that passes the city's building code (stamped "APPROVED"), next to the same building with a house-rules sign from the residents' association: "no bikes in the hallway", "bins out on Tuesday"; a caretaker with a clipboard walks the hallway checking the house rules): "The typecheck is the city's building code: the same rules for every building in the world. But our house has its own rules too, rules only we care about. So we need a caretaker who knows our house rules, and walks the hallways checking them, every single time."

3 (info cards: three rule cards, "T2: no getBy in tests", "T3: no sleeps", "T8: every test has a tag", each with a one-line reason from docs/BEST-PRACTICES.md underneath): "These are the rules you've followed since section 17. No locating elements in a test. No sleeps. Every test tagged. Until now, they've lived in a document, and in your head. From this lecture on, they live in a script that checks them in about a second."

4 (labelled diagram that builds: "npm run lint:framework" -> "node tools/check-framework.mjs" -> walks "src/" and "tests/" line by line -> a rule card "id / where / bad / message" -> output line "✗ file:line [T3] No fixed waits..." -> exit code "0 = clean, 1 = stop"; beside the rule card, a link to "docs/BEST-PRACTICES.md: the why"): "Our caretaker is a small script: tools slash check framework. N P M run lint colon framework runs it. It walks every file in src and tests, one line at a time, and checks each line against our rules. Each rule has an id, and its reason lives in best practices. Let's open it up."
