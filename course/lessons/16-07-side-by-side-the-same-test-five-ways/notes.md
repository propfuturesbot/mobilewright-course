# 16.7 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, ~5 min). No IDE segment, no device run.
- Every number is counted from the five lesson files (re-count if any of them changes):

  | Lesson file | Lines in file | Lines from `test(` to the end | Test-ID strings in the test body |
  | --- | --- | --- | --- |
  | 16-02 flat | 28 | 26 | 13 |
  | 16-03 screen objects | 84 | 21 | 1 (`tab-cart`) |
  | 16-04 flows | 65 | 18 (8 of them wiring) | 0 |
  | 16-05 Screenplay | 101 | 14 | 0 (13 ID strings in its interactions/tasks/questions) |
  | 16-06 fixtures | 15 | 12 | 0 |

  Command used: `grep -oE "'[a-z]+-[a-z0-9-]+'|\`[a-z]+-[a-z-]*\$" <file> | wc -l` plus reading each file.
- Scene 5 "the iPhone shows a new sheet after sign-in ... that's exactly what happened in this course": the
  Save Password sheet, fixed in `AuthFlow.signInThroughForm` via `LoginScreen.dismissSavePasswordIfShown()`
  (docs/VERIFIED.md).
- Scene 6 times ("minutes", "an hour", "days") are the course's judgement, matching docs/ARCHITECTURE.md
  ("New team members need days" for Screenplay; "a team can learn this framework in a day").
- Scene 7: the agent sections are Parts 5-7 (sections 20-27); the checker is `tools/check-framework.mjs`.
- Ends on the next-lecture scene; no "Thanks for watching".
