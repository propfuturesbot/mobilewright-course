# Assessments review

## Counts

- quizzes.json: 33 quizzes (one per section), 165 questions, 5 per quiz, 4 answers and 4 explanations each.
  Correct-answer spread: A 38, B 43, C 45, D 39. Each section uses all four positions.
  Every `related_lecture_title` matches outline.json exactly.
- roleplays.json: 8 role plays, after sections 2, 15, 16, 27, 28, 30, 32, 33.

## Questions to check

Most of these rest on a lesson's notes.md where the narration does not state the fact, or on a fact the notes still mark TODO(verify).

| Sec | Lecture | Why unsure |
| --- | --- | --- |
| 1 | 1.3 | What the guardrails are for. Closer to recall than a decision; swap it if you want something stronger. |
| 2 | 2.5 | "Flutter needs a debug build" comes only from the README support table. It was never run, because Brew Stop has no Flutter build. |
| 6 | 6.4 | The `-g "wrong password"` answer is right, but notes.md says it also matches tests in other files. The explanation says so. The line number was left out because the script says `:14` and the notes say 17. |
| 7 | 7.1, 7.3, 7.5, 7.6 | None of section 7 is device-verified yet: first-match action, `check()` on the switch, `nth(1)`, and `getByText('Espresso')` finding the row on Android but nothing on iPhone (TODO(verify) in the notes). |
| 10 | 10.2 | The notes expect the recorded "Open" tap to fail on Android, but that is TODO(verify) and the real output was not captured. |
| 10 | 10.5 | "Animations stay off after the run" comes from a source comment. It is TODO(verify) on a device. |
| 11 | 11.5 | `test.use({ screenshot })` inside a describe raising an error at load time comes from the source. The exact error is TODO(verify). |
| 12 | 12.2 | "Once per worker" comes from the opener only. |
| 13 | 13.3 | The question has a 2-line code snippet with a line break. Check that Udemy displays it cleanly. |
| 14 | 14.4, 14.6 | The `tap()` vs `click()` behaviour in a web view: the phone runs are still TODO(verify) in the notes. |
| 17 | 17.12 | A distractor turns on a fine point: only `expectLoaded` in BaseScreen may assert (rules S1 and F1). |
| 18 | 18.5 | The question says the test "waits forever" when nobody answers the location prompt. The opener says only that it "just stands there, waiting". |
| 19 | 19.5 | A distractor cites rule T4 (tapping by coordinates), which is taught in 19.4 and 17.8, not 19.5. |
| 21 | 21.7 | "The official package wraps Mobile MCP" comes only from the `npm view` output in notes.md. The lecture has no concept.md or script.md. |
| 22 | 22.3 | "The reviewer adds `{ mask: true }`" comes from notes.md and from-cli.spec.ts, not from narration. |
| 23 | 23.4 | "Claude Code loads only each skill's name and description at session start" is TODO(verify) in notes.md. |
| 25 | 25.5 | The ORD-014 example (the pattern passes even when every order has the same number) comes from notes.md and the agent's review.md. |
| 26 | 26.2 | "Docs can be wrong, import lines cannot" comes from the opener only. The agent-written layer map was not read. |
| 28 | 28.3 | `forbidOnly` catching a `test.only` split over two lines is also stated in 28.6, but the exact error is TODO(verify) in the 28.3 notes. |
| 30 | 30.8 | "A provider with no secret is skipped and stays green" is taught in the opener, but cloud.yml has never run on GitHub. |
| 32 | 32.5 | "The bundle-ID failure is a test bug" comes from the agent's diagnosis.md. The narration for that part is a recorded segment. |
| 33 | 33.3 | "Done means three green runs on both phones" comes from the opener. |

Sections 10 to 13 and 27 to 33 mostly have no script.md or concept.md. Those questions rest on opener.md, notes.md and the code files.

## Role plays

Every key point cites a lecture. Facts used from docs/VERIFIED.md:
- The iPhone Save Password sheet takes the app out of the element tree, and a retry right after a failure also failed. Used in the section 15 role play.
- No signed `.ipa` ships, so the iPhone is skipped on real-device clouds. Used in the section 30 role play.

The section 16 role play quotes lines-per-test figures only in the persona's pushback ("only 15 lines"). Those figures come from 16.7.
