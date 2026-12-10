# 3.2 Node and the course repo: notes for the recording lane

Shape: CourseSmith opener -> IDE segment (`course/video/lectures/03-02-code/spec.json`). No phones (`"phones": []`).
File shown: `setup.sh` (this folder), language bash.

## Runs
- `versions`, `mw`: real output captured on this Mac on 2026-12-09 (node v22.23.5, npm 10.9.9, mobilewright 1.0.1).
  Re-record with `source tools/env.sh` first; replace if the versions changed and fix the narration ("twenty-two point twenty-three").
- `ci`: MANUAL, `npm ci` in a temporary fresh clone (never in the working tree while another lane uses node_modules).

## TODO(verify)
- `brew install node@22` installs a keg-only formula (brew info says `[keg-only]`); on this Mac it is linked, so `node`
  works. Line 3 `brew link --force node@22` is my addition (docs/SETUP-MAC.md step 1 does not have it). Verify on a fresh
  Mac that without it `node` is "command not found", and that the link command puts it on PATH. If brew prints a
  different recommended command, use that one. docs/SETUP-MAC.md should get the same fix (not my file).
- Homebrew says node@22 is deprecated (end of life 2027-04-30). Fine for now; revisit before publishing.
- `git clone <your copy of this repository>`: the repo has no public URL yet; replace the placeholder when it does.
