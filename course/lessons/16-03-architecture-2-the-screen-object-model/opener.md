# 16.3 Architecture 2: the Screen Object Model (opener)

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram, chain_reveal]

1 (whiteboard story: the grid of thirty-two test files from 16.2, each with "login-submit" highlighted; an arrow pulls all thirty-two highlights out into one card labelled "LoginScreen"): "Last time we counted thirty-two files that all type login submit. So here's the obvious fix. What if that ID lived in exactly one place, and every test went there to get it?"

2 (board metaphor: a hotel front desk; guests ask "where's the pool?", "where's breakfast?"; the receptionist points at one map pinned behind the desk; a builder moves the pool and only the one map is redrawn): "Think about a hotel front desk. Guests don't memorise where the pool is. They ask the desk, and the desk has one map. When the hotel moves the pool, they redraw that one map, and every guest still finds it. Nobody goes round telling each guest separately."

3 (labeled diagram that builds: one box per screen, "LoginScreen", "MenuScreen", "ItemScreen", "CartScreen"; inside each, two labelled parts: "where things are (getters)" and "what you can do here (actions)"; a test box on the right with arrows into each screen box): "That's the Screen Object Model. If you've done web testing, you know it as the Page Object Model. On a phone, we say screen. One class per screen. Each class holds two things: where the elements are, and the actions you can do on that screen. The test just talks to the screens."

4 (chain reveal: "test ID renamed" -> "one getter changes" -> "every test still passes"): "So when a test ID is renamed, one getter changes, and every test that uses it keeps working. That's the whole promise. Let's build four small screen objects for our test and see what the test looks like afterwards. Let me show you this in code."
