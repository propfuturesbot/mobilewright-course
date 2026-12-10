# 21.1 notes for the recording lane

- **File shown:** `mcp.json` in this folder is a byte-for-byte copy of the repo's `.mcp.json` (the tab says `.mcp.json`).
  Language `json`. No phones: `"phones": []`.
- **Runs:**
  - `add` (MANUAL, terminal only): in a scratch copy of the repo with `.mcp.json` removed, run
    `claude mcp add --scope project mobile-mcp -- npx -y @mobilenext/mobile-mcp@latest`, then `cat .mcp.json`.
    Never run it in the real repo (it would rewrite the committed `.mcp.json`).
  - `list` (MANUAL, terminal only): `claude mcp list` from the repo root.
  - `agent` (AGENT, terminal only, `platforms: []`): prompt "List the available mobile devices." Both phones
    must be online, so the answer names both.
- Facts checked in this repo: the `.mcp.json` content; Mobile MCP's tool name `mobile_list_available_devices` and the
  `mcp__mobile-mcp__` prefix (from the 1.2 session, `course/video/public/01-02/agent-stream.jsonl`);
  `npx -y @mobilenext/mobile-mcp@latest --help` (stdio is the default, `--listen` for HTTP, an `install` command).

## TODO(verify)

- The exact text `claude mcp add --scope project ...` prints, and the exact JSON it writes (it may add
  `"type": "stdio"` and `"env": {}`; the narration already says "it may add a field or two"). Replace `terminal.add`.
- The exact output of `claude mcp list` in the current Claude Code. Replace `terminal.list`.
- The agent's device lines (names/versions) come from the real session; the narration says "the Android emulator and
  the iPhone simulator": check both are listed.
