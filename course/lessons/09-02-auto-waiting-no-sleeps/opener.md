motioncraft_preset: swiss-poster
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_comparison]

1 (whiteboard: the calm waiter from the last lecture walks onto the board; beside him a phone shows a spinning wheel): "In the last lecture, I promised you a waiter. Here he is. And to see why we need him, let's look at the most common reason a mobile test fails when nothing is wrong with the app."

2 (whiteboard story: a phone; a finger taps 'Sign in'; a spinner appears; the test immediately looks for the menu, a magnifying glass finds nothing, red cross labelled 'CI'; beside it a laptop with a green tick labelled 'my machine'): "The test taps Sign in. The app shows a spinner for a moment while it talks to the server. The test doesn't wait. It looks for the menu straight away, finds nothing, and fails. On your laptop, it passed. In CI, on a slower machine, it's red."

3 (board metaphor, comparison of two waiters: left, a waiter holding a kitchen timer set to 10 minutes, taking a plate from a diner who is still eating, and in a second frame a diner with an empty plate waiting; right, a waiter watching the table, stepping in the moment the fork goes down): "So picture two waiters. The first one sets a timer. Ten minutes after you sit down, he comes for your plate, whether you've finished or not. Sometimes you're still eating. Sometimes you've been sitting with an empty plate for eight minutes. The second waiter just watches. The moment you put your fork down, she's there."

4 (comparison card: 'sleep(2000): always 2 s, sometimes not enough' with a red cross; 'expect(...).toBeVisible(): as long as the app takes, up to a limit' with a tick): "A sleep is the first waiter. It's a guess, and the guess is always either too long or too short. Mobilewright is the second waiter. So let's write a slow sign-in, with no sleeps in it at all."
