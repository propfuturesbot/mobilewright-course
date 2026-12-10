# 21.7 notes for the recording lane

- **File shown:** `mcp.json` (tab `.mcp.json`, language `json`): the config from Mobilewright 1.0.1's README
  (`node_modules/mobilewright/README.md`, "Mobilewright MCP"). It is NOT the repo's config; don't copy it over
  `.mcp.json`. No phones.
- **Run `view`** (plain command, terminal only): `npm view @mobilewright/mcp description dependencies`.
  Read-only. Output captured on 2026-12-09:
  `description = 'Mobilewright MCP server (wraps @mobilenext/mobile-mcp)'`,
  `dependencies = { '@mobilenext/mobile-mcp': '^1.0.16' }` (package version 1.0.1). The lane replaces it with the
  real output on the day.
- This settles COURSE.md's "Verify on device: the exact relationship between `@mobilewright/mcp` and
  `@mobilenext/mobile-mcp`": the official package wraps Mobile MCP.
- Cloud tools (`mobile_login_to_cloud_provider`, `mobile_list_remote_devices`, `mobile_allocate_remote_device`,
  `mobile_release_remote_device`) are from Mobile MCP 1.0.21's README and tool list. Nothing is run against the cloud;
  the narration says so.

## TODO(verify)

- Cloud devices through MCP are not run in this repo (no Mobile Next account). If an account becomes available,
  an AGENT run with the README prompt ("log in to mobile next cloud and then show me which remote devices are
  available to me") could replace the `cloud` explain step. Until then the narration must stay as is: no claims
  about what the cloud returns.
- "Section 4 has shown why a cloud iPhone matters on Windows": check section 4's final lecture titles still match.
