# 33.9 Keeping your skills current

motioncraft_preset: sticky-notes
guaranteed_scenes: [board_metaphor, info_cards, board_steps_timeline, board_narrative_scene]

1 (whiteboard metaphor: a garden; one half neatly kept with a small watering can, the other half overgrown after a few months of neglect): "A garden doesn't fall apart in a day. You skip a week, then a month, and one day you realise you don't recognise it. Skills in a young tool are like that. Mobilewright went to one point zero in December twenty twenty-six. It will change quickly. A little attention often beats a big catch-up once a year."

2 (info cards, three cards: 'the changelog', 'the course updates', 'where to ask'): "So three habits. Read the changelog. Use the course updates. And know where to ask when you're stuck."

3 (whiteboard: a terminal showing 'npx mobilewright --version' and next to it a release page with headings 'Added', 'Fixed', 'Changed'): "The changelog first. When a new version comes out, read its release notes before you upgrade. Check what you're on with npx mobilewright dash dash version. Remember this repo pins an exact version in package dot json, on purpose. So an upgrade is a choice you make, in its own pull request, not something that happens to you on a Monday morning."

4 (board steps timeline: 'read the release notes' -> 'upgrade on a branch' -> 'npm run check' -> 'full run on both phones' -> 'merge'): "And upgrade like you'd ship any change. Read the notes, upgrade on a branch, run npm run check, run the full suite on both phones, and only then merge. If something breaks, you know exactly which change did it."

5 (whiteboard: a night sky with a small robot checking a list of lessons, one lesson flagged red): "The course updates. Every night, a workflow in this repo called course canary installs the newest Mobilewright, and runs every lesson against it. If a release breaks a lesson, I find out, and that lecture gets re-recorded. And as I promised in the last lecture, when a feature from the roadmap ships, a new lecture follows."

6 (info cards: 'the Q&A section of this course', 'Mobilewright's GitHub issues', 'Mobilewright's documentation site'): "Where to ask. For anything about this course, the course itself or its exercises, use the Q and A section here on Udemy. That's where I answer. For Mobilewright itself, a bug or a missing feature, the project's own GitHub repository is the place, and its contributing guide explains how to report an issue. And the documentation site at mobilewright dot dev is the reference."

7 (whiteboard: a bug report card with three lines: 'version', 'steps', 'expected vs actual', next to a small terminal 'npx mobilewright doctor'): "And when you do report a bug, write it the way we write a diagnosis. The version. The smallest steps that reproduce it. What you expected, and what happened instead. Run npx mobilewright doctor and include what it says. A good bug report gets fixed. A vague one gets a question back."

8 (whiteboard: a timeline of the course: two phones, a locator, a framework of layers, a robot, a CI pipeline, a cloud, a report, a triage nurse, and finally an L plate replaced by a full licence): "Let's look back for a moment. You started with one test on two phones. Then locators, waiting, assertions, real device features. A framework with seven layers and rules that check themselves. AI agents that explore, write and triage, with you reviewing every step. CI, cloud devices, reports. That's the whole job of a mobile test engineer today."

9 (sticky notes titled 'Remember', three notes): "So, to remember. Read the changelog before you upgrade, and upgrade on purpose, on a branch. When a lecture or a lesson stops matching the tool, the course gets updated, so check back. And ask in the course Q and A for the course, and on Mobilewright's GitHub for the tool."

10 (whiteboard: the driving examiner from section 33 hands over a full licence; the learner driver smiles and drives off between two phones like road signs): "And that's the end of the course. Thank you, sincerely, for taking it all the way to the end. I know that's a lot of hours, and you put them in. Go build something with it, put it on your GitHub, and if it gets you that interview, or that new role, I'd love to hear about it in the Q and A. Congratulations, you've finished the course."
