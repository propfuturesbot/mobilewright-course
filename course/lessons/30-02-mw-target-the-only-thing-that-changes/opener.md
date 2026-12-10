# 30.2 MW_TARGET: the only thing that changes

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, diagram_moves]

1 (whiteboard story: a test file with dozens of 'if (cloud)' branches scribbled in red, a tired tester next to it): "Here's how cloud testing goes wrong in a lot of teams. Someone adds a cloud provider, and little bits of it leak into the tests. An if-cloud here, a longer wait there, a different device name somewhere else. A year later, nobody can tell which tests run where, or why."

2 (whiteboard metaphor: the SIM card swap again; one phone, one test file, three SIM cards labelled local, testingbot, mobilenext): "We're not doing that. Remember the SIM card from the last lecture. The phone is the same, the tests are the same, and only the network changes. In this repo, the SIM card is one environment variable: M W underscore target."

3 (diagram that builds: 'MW_TARGET' -> 'env.ts: is it a valid name?' -> 'targets.ts: resolveTarget()' -> four outputs fanning out: 'driver', 'projects', 'timeouts', 'workers' -> 'mobilewright.config.ts'): "Here's the path it takes. Env dot T S reads M W underscore target and checks it's a name we know. Then a function called resolve target, in targets dot T S, turns it into four things: which driver talks to the phones, which projects run, how long to wait, and how many phones at once. And the config just uses those four. Nothing else in the framework knows which provider is in use."

4 (whiteboard: a padlocked .env file next to a GitHub 'secrets' padlock; an arrow from both into process.env): "And the keys for each provider? They never go in the code. On your machine, they live in a dot env file that git ignores. In CI, they're secrets. Either way, they arrive as environment variables. Let me show you this in code."
