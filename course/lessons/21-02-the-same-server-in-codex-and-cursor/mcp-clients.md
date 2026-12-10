# One server, three clients

## Claude Code
Already done: .mcp.json in the repo (lecture 21.1).

## Codex
codex mcp add mobile-mcp -- npx -y @mobilenext/mobile-mcp@latest

Or by hand, in ~/.codex/config.toml:

[mcp_servers.mobile-mcp]
command = "npx"
args = ["-y", "@mobilenext/mobile-mcp@latest"]

## Cursor
In the project, .cursor/mcp.json:

{
  "mcpServers": {
    "mobile-mcp": {
      "command": "npx",
      "args": ["-y", "@mobilenext/mobile-mcp@latest"]
    }
  }
}

## Or let Mobile MCP find your clients
npx @mobilenext/mobile-mcp@latest install
