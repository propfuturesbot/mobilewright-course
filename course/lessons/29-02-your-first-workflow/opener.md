# 29.2 Your first workflow

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, diagram_moves, board_narrative_scene]

1 (whiteboard story: a brand-new laptop in a box; a tester unboxes it and has to install Node, Java and the packages before running a single test): "Picture your first day at a new job. They hand you a brand-new laptop. Before you can run one test, you install Node, you install Java, you run npm install. Half a day, gone. Now here's the thing. A GitHub Actions job starts on a brand-new machine every single time. Every job, every run, it's day one again."

2 (whiteboard metaphor: a recipe card titled 'job' with four numbered lines: 1 get the code, 2 set up the kitchen, 3 cook, 4 plate it up and photograph it): "So a job is a recipe that a stranger follows on an empty kitchen. Four steps, always in this order. Get the code. Set up the tools. Run the tests. And keep the evidence, the report, before the machine is thrown away at the end."

3 (diagram that builds: a box 'pull request opened' -> 'GitHub starts a fresh machine' -> four steps 'checkout', 'setup', 'run', 'upload report' -> 'machine deleted', with the report arrow escaping to a box 'artifact'): "Here's the flow. Something happens on GitHub, like a pull request. GitHub starts a fresh machine. It checks out our code, sets up Node and Java, runs the command, uploads the report, and then deletes the machine. Anything we didn't upload is gone."

4 (whiteboard: three job cards, rules, android-smoke, ios-smoke, each with the same 'setup' sticker on it, and one shared box labelled '.github/actions/setup'): "And in this repo, every job does that second step the same way. So instead of copying the same lines into every job, we wrote them once, as our own small action, and every job just says: use the setup action. In section 28 we saw the rules job call it. Now let's open it up and see what's inside."
