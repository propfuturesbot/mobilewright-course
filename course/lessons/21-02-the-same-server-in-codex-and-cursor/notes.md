# 21.2 notes for the recording lane

- **File shown:** `mcp-clients.md` (language `markdown`), a notes file typed during the lecture. No phones.
- **Sources:** the Codex command and `config.toml` block and the `install` command are from Mobile MCP's README
  (version 1.0.21, in the npx cache) and `npx -y @mobilenext/mobile-mcp@latest --help`
  ("install: Add mobile-mcp to the MCP clients detected on this machine"). Cursor's `.cursor/mcp.json` uses the same
  `mcpServers` shape as Claude Code's `.mcp.json`.
- **Runs (both MANUAL):**
  - `codex`: Codex CLI with mobile-mcp added, `codex exec "List the available mobile devices"`, both phones online.
  - `cursor`: a screenshot of Cursor's MCP settings with mobile-mcp enabled, saved as `public/21-02/cursor-mcp.png`
    (shown as a large "CURSOR" window over the editor). Use a scratch copy of the repo; don't commit `.cursor/`.

## TODO(verify)

- Codex and Cursor must be installed on the recording Mac. If one is not, drop that run step and its narration
  rather than faking output.
- `codex mcp add mobile-mcp npx "@mobilenext/mobile-mcp@latest"` is the README's form. Check it against
  `codex mcp add --help` (newer Codex versions may want `--` before the command). Fix line 7 if needed.
- The real `codex exec` output format (replace `terminal.codex`), and that Codex reads AGENTS.md in this repo.
- Cursor's settings page wording ("Tools & Integrations" vs "MCP") in the current Cursor; narration only says
  "Cursor's settings page".

## Recorded 2026-12-10

- Codex CLI 0.175.0 needs `--` before the server command: line 7 fixed (and `-y` in the TOML args, as Codex writes
  it). Real `codex exec` (ChatGPT login, scratch CODEX_HOME, approval_policy="never"): it read CLAUDE.md and
  docs/ARCHITECTURE.md, called mobile_list_available_devices, ran npm run check unasked, and listed both phones.
- Cursor is not installed on the recording Mac: the `cursor` run step is dropped and the narration says so.
- With an API key, Codex refused this org ("codex_byok_restricted_by_api_credit_promo"); ChatGPT login works.
