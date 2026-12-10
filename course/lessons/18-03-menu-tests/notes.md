# 18.3 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~85 s) + IDE segment `course/video/lectures/18-03-code/spec.json`.
- Code file: `menu.spec.ts.txt`, a faithful copy of `tests/menu/menu.spec.ts`, wrapped to 68 characters. `.txt` for
  the reason given in 18-02's notes (real import path; keeps it out of typecheck and the runner).
- Run: `npx mobilewright test tests/menu --workers=2` (real file). Start on the sign-in screen; each test deep-links in.
- Facts: `counts.all` 40, `counts.tea` 12 (`src/data/menu.ts`); the six lattes comment is in the real file;
  `toggleFavorite` holds 1000 ms because React Native needs 500 ms (`src/screens/menu.screen.ts`, VERIFIED known
  issue 5); `favoriteRow` locates by label (the screen object's own comment).

## TODO(verify)

- Trim the real terminal to the 8-line panel (command, 2-3 results, `...`, totals). Expected: 12 passed.
