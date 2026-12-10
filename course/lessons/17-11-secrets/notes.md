# 17.11 notes for the recording lane

- Type: demo (framework walk). Opener (`opener.md`, ~80 s) + IDE segment (`video/lectures/17-11-code/spec.json`).
  No phones. `"language": "bash"` for the dotenv file.
- Code shown: `env.example.txt` here = the whole of `.env.example` (repo root), with three long comment lines
  re-wrapped to <= 68 characters. No setting line was changed. 36 lines.
- Do NOT open, show or read the lane machine's real `.env` on screen. The explorer tree lists `.env` (it exists
  locally) but the editor never opens it.
- Facts: `.gitignore` line 8 is `.env`. GitHub workflows read secrets, e.g. `.github/workflows/cloud.yml`
  (`TESTINGBOT_KEY: ${{ secrets.TESTINGBOT_KEY }}`). `mask` hides the value in step titles only; a screenshot still
  shows the field (docs/BEST-PRACTICES.md rule 7). CLAUDE.md: "Never commit, push, or change CI secrets."
  Demo accounts are the app's built-in test users (src/config/env.ts defaults).
- Rules named: C1, T6. `mask: true` is a convention (CLAUDE.md, review checklist), not a checker rule; the narration
  does not call it one.
- Runs (terminal only, read-only):
  - `ignored`: `git check-ignore -v .env`. Expected `.gitignore:8:.env<TAB>.env` (exit 0 because it is ignored).
  - `mask`: `grep -rn "mask: true" src tests | cut -d: -f1,2`. Real output at writing time:
    `src/screens/login.screen.ts:20`, `tests/auth/login.spec.ts:29`.

## TODO(verify)

- `ignored`: run it and paste the real output (not run while writing).
