# 30.11 notes for the recording lane

- Type: concept. CourseSmith only (`concept.md`, 11 scenes, about 5 min). Last lecture of section 30; the final scene
  names 31.1 "The built-in reporters" (list, html, junit).
- No prices or trial terms are stated on purpose (they change). The "unsupported" error and "skip, don't delete" rule
  come from docs/CLOUD.md ("Features that depend on the provider").

## TODO(verify)

- Scene 5: "Sauce Labs needing Enterprise for this" comes from COURSE.md / docs/CLOUD.md. Sauce's own README mentions a
  free tier with 1 concurrent device; confirm which plan actually allows Mobilewright real-device runs before
  recording, and adjust 30.6 and this scene together.
- Re-run `npm view @browserstack/mobilewright peerDependencies` and `npm view @testmuai/mobilewright peerDependencies`
  on recording day; if either now allows ^1.0.0, scene 7 ("two that don't today") must change.
