# 28.4 Required checks and branch protection

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_narrative_scene, board_metaphor, info_cards]

1 (whiteboard story: a pull request page with a red cross next to "rules", and a big green "Merge" button still clickable; someone clicks it anyway, with a shrug: "it's probably fine"): "Here's something that surprises a lot of people. Everything we've built so far runs on every pull request. But on its own, a red check is just a warning. The green merge button is still there. Anyone can click it and say, it's probably fine."

2 (board metaphor: a turnstile with its arms removed; people walk straight through while the ticket reader still beeps red): "That's our turnstile with the arms taken off. The reader still beeps red when you don't have a ticket. But you can walk straight through. The checks report. They don't stop anything. Not until we tell GitHub they're required."

3 (info cards: "lives in the repo: .github/workflows/pr.yml" on the left; "lives in GitHub's settings: branch protection, required checks, approvals" on the right, with a padlock icon): "And this part is different from everything else in this course. It doesn't live in the repo. There's no file for it. It's a setting in GitHub, so I'll show it to you as screenshots."

4 (whiteboard: late evening; a person with an "admin" badge unticks one box on a settings page; the rest of the team is asleep, and no pull request appears anywhere): "And there's a catch. Because it isn't a file, changing it never goes through a pull request. An admin can untick a box late one evening, and nobody reviews it, or even notices. So I keep the exact settings written down in the repo, in a small checklist, where anyone can compare what's set with what should be. Let's write it."
