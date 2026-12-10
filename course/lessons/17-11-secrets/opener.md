# 17.11 Secrets (opener)

motioncraft_preset: highlighter
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a pull request titled "fix flaky login"; in its diff, one highlighted line with a real sign-in typed straight into the test; then the same sign-in visible in a test report shared in a team chat; then a security email with a red subject line "Please check this repository"): "Here's how secrets usually leak from a test suite. Nobody means to. Someone's debugging a sign-in test at six in the evening, types their real sign-in into the test to try something, and it gets committed. Or it shows up in a test report that's shared in the team chat. Either way, now it's everywhere."

2 (board metaphor: a hotel key-card system: the building plans hanging in the lobby show where every lock is, but no codes; the codes live in a locked office; the room numbers on the doors are public): "Think about the building again. The plans can hang in the lobby: they show where every lock is. But the codes for the locks are never on the plans. They live in a locked office, and only the people who need them get them."

3 (info cards, three: "Never in git: anything that unlocks an account", "In git on purpose: the NAMES of the settings", "Fine in git: the demo app's built-in test users"): "So what's allowed in the repo, and what isn't? Anything that unlocks an account: never. The names of the settings: yes, and they should be there, so people know what can be set. And the demo app's built-in test users are fine. They're part of the app we built for this course, not anyone's real account."

4 (labeled diagram that builds: on the left ".env.example (in the repo): the NAMES"; in the middle, two locked boxes: ".env on your laptop (git-ignored)" and "CI secrets (GitHub)"; arrows from both into "src/config/env.ts"; from there to "users.standard"; then to "LoginScreen.signIn" with a small mask icon on one field; a label at the report: "step titles show •••"): "Our framework works the same way. The repo has the names of every setting, in a file called dot env dot example. The values live in a dot env file that git ignores, or in CI secrets. They flow through env dot T S into the users, and that field is typed with mask true, so it stays out of the report. Let me show you this in code."
