# 12.7 Tags and --grep (opener)

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_narrative_scene, board_metaphor, board_labeled_diagram]

1 (whiteboard story: a pull request waiting with a clock "full suite: 45 min"; a developer drums his fingers; next to it, a small box labelled "the 5 tests that matter most: 4 min" with a green tick): "In the last lecture, we sped things up by adding phones. But there's a cheaper trick. Not every change needs every test. When someone opens a pull request, they don't want to wait forty-five minutes. They want the handful of tests that prove the app basically works, in four. The rest can run tonight."

2 (board metaphor: a library shelf; each book has a coloured sticker on its spine, red for "new", green for "classics"; a librarian pulls only the red-sticker books in one sweep): "Think of a library. The librarian doesn't read every book to find the new arrivals. Each one has a coloured sticker on its spine. Want the new arrivals? Pull every red sticker. Want everything except those? Easy too. Tags are those stickers, and they go on your tests."

3 (labeled diagram: a test line "test('signs in', { tag: '@smoke' }, ...)" with the tag circled; arrows to two commands: "--grep @smoke  ->  only these", "--grep-invert @smoke  ->  everything else"; a small note "this repo: @smoke on every pull request, @regression nightly"): "A tag is a word starting with an at sign, written next to the test's name. Then dash dash grep picks the tests with that tag, and dash dash grep invert picks every test without it. This repo uses two: at smoke, which runs on every pull request, and at regression, which runs every night."

4 (spotlight: three test cards on a desk, the first with a red "@smoke" sticker, the other two with green "@regression" stickers, the last one also wearing a blue "@auth" sticker): "We'll put stickers on three sign-in tests: one smoke, two regression, and one of those also gets a second sticker for the area it covers. Then we'll pull them out by sticker, both ways. Let me show you this in code."
