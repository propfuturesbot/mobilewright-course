# 19.2 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~80 s) + IDE segment `course/video/lectures/19-02-code/spec.json`.
  **No phones** (`"phones": []`), terminal-only runs.
- Code file: `login.screen.ts.txt`, a faithful copy of `src/screens/login.screen.ts` wrapped to 68 characters
  (Prettier style; same code). `.txt` so it is not type-checked in this folder (its relative imports only resolve
  inside `src/screens/`).
- `sandbox.sh` (this folder, not shown in any video) runs a command in a throwaway copy of the repo with one file
  replaced, so the deliberate break never touches the real `src/` or `tests/`. It copies the repo with rsync
  (excluding node_modules, .git, demo-app, apps, course, reports), symlinks node_modules, copies the file in, runs the
  command, and deletes the copy on exit. Sections 19.2-19.5 use it.
- Runs (both `platforms: []`, shown as `npm run typecheck`):
  - `pass`: sandbox with the unedited copy -> exit 0, only npm's two banner lines (real output, 2026-12-09).
  - `fail`: edit `async signIn(user: User)` -> `async submitForm(user: User)` -> exit 1, three errors:
    `src/flows/auth.flow.ts(27,24)`, `tests/auth/login.spec.ts(11,23)`, `tests/auth/login.spec.ts(18,23)`, all
    `error TS2339: Property 'signIn' does not exist on type 'LoginScreen'.` (real output, 2026-12-09, TypeScript 7.0.2;
    tsc took ~0.3 s.) The spec's terminal already holds this real output.
- VS Code F2 "Rename Symbol" is standard VS Code; not shown on screen, only said.

## TODO(verify)

- The 9-line terminal for `fail` (cmd + 2 banner lines + 3 wrapped errors) is one line taller than the panel; the
  last continuation line may be cut. Acceptable, or switch the run to `npm run typecheck --silent`.
