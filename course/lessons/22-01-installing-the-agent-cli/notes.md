# 22.1 notes for the recording lane

- **Prerequisite for all of section 22:** `npm install -g @mobilewright/cli@latest` on the recording Mac (the
  `install` run). `@mobilewright/cli` is NOT in this repo's `node_modules`; `which mobilewright-cli` found nothing
  on 2026-12-09, so nothing about its output was run here.
- **File shown:** `install.sh` (language `bash`). It is install notes, not a script to execute. No phones.
- **Runs:** `install` (MANUAL), `help` (`mobilewright-cli --help`, terminal only), `devices`
  (`mobilewright-cli devices`, terminal only, both phones online), `skill` (MANUAL, in a scratch copy of the repo:
  it writes into `.claude/`, which must not change in the real repo).
- Facts confirmed without the CLI installed: `npm view @mobilewright/cli` → version 1.0.1, bin `mobilewright-cli`,
  description "Token-efficient command line interface for driving mobile devices from coding agents".
  Mobilewright 1.0.1's README (`node_modules/mobilewright/README.md`, "Mobilewright CLI"): the install command,
  `mobilewright-cli install` (skill for Claude Code), `--skills agents` (for `.agents/skills/`), `devices`,
  `--device <id> launch <app>`, "the CLI remembers it for later commands; when exactly one device is online, you
  can omit --device", `snapshot`, `fill`, `tap`, `expect visible --text`, `screenshot -o`, `app-install`.

## TODO(verify)

- All four terminal blocks are placeholders: replace with the real output (`help` and `devices` are replaced by the
  lane; `install` and `skill` by hand).
- `mobilewright-cli --help` really lists the commands the `help` narration names (snapshot, tap, fill, expect).
- Where `mobilewright-cli install` writes the skill for Claude Code (the placeholder says
  `.claude/skills/mobilewright-cli/`) and whether it writes anything else. Fix the `skill` narration
  ("one new skill folder, with a SKILL.md file inside") if not.
- The Android device id `mobilewright-cli devices` prints (placeholder `emulator-5554`); 22.2 uses it.
