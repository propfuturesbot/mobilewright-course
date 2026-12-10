# 29.9 Sharding

motioncraft_preset: swiss-poster
guaranteed_scenes: [board_metaphor, board_comparison, diagram_moves]

1 (whiteboard metaphor: a supermarket with one open checkout and a long queue, then three checkouts open and the queue splits into three short ones): "Think of a supermarket with one checkout open. Thirty people in the queue, one at a time. Now open two more checkouts. Same shoppers, same items, but the queue is gone in a third of the time. That's sharding. You split the list of tests across several machines, and each runs its share."

2 (whiteboard: one Android emulator with a long scroll of tests running one after another, and a clock going round): "And why do we need it? On a C I machine we have one Android emulator. One phone means one test at a time. Twenty-five Android tests, each signing in and tapping through screens, add up. So the nightly run hands the list to three machines, each with its own emulator."

3 (diagram that builds: 'matrix: shard 1, 2, 3' -> three ubuntu boxes side by side, each 'its own emulator', labelled '--shard=1/3', '--shard=2/3', '--shard=3/3' -> each uploads 'blob-android-N'): "Here's how the job does it. One job definition, and a matrix with three values: one, two and three. GitHub starts three copies of the job. Each runs mobilewright test with dash dash shard, one of three, two of three, three of three. Mobilewright splits the list the same way on every machine, so every test runs exactly once."

4 (board comparison: left 'shards': three CI machines, three emulators, 'for phones you own'; right 'cloud workers': one CI machine, MW_WORKERS=6, six cloud phones): "And one thing to keep in mind. Sharding is for when the phones are on the C I machines. When the phones are in a cloud, you don't need more machines. One machine can drive six cloud phones at once. You just raise the number of workers. Let's look at the matrix."
