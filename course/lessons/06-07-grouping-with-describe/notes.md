# 6.7 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/06-07-code/spec.json`.
- **Render blocker:** test.spec.ts is 25 lines after wrapping; CodeWalk fits at most 16 lines when a
  terminal is shown (see 6.3 notes).
- Last lecture of section 6: the `remember` step closes the section; the outro leads into section 7 (7.1).
- App starts on the sign-in screen, fields empty.
- One pass run, both phones. The recording should show the email typed twice per phone (once per test).
- The old script's `-g "Sign in"` run was dropped (it is mentioned in `d_method`, not run). Note: in this
  project `-g "Sign in"` would also match other tests whose title contains "Sign in"; that is why it is
  not recorded.
- The `b_method` hover signature is a simplified teaching signature, not the exact type.
- TODO(verify): the terminal shows the group as `Sign in ›` before the test title (placeholder output).
