# 23.7 notes for the recording lane

- Type: demo. Opener (`opener.md`, ~70 s) + IDE segment `23-07-code`: types `.mcp.json` (`"language": "json"`),
  then a short real agent session. Android only (one phone label).
- `mcp.json.txt` is the repo's `.mcp.json`, byte for byte.
- AGENT `agent`: read-only prompt, `allowedTools` = Mobile MCP only. The lane's `record_agent` clears the app's data
  and launches it first, so the screen is the sign-in form WITH the first-launch welcome banner; the narration
  names the banner. Expected: the agent lists devices and reads the elements. It must not tap.
- Still `23-07/android-login.png`: the sign-in screen (first frame of the agent recording is fine).
- Tool-name prefix: the 1.2 session (`course/video/public/01-02/agent-stream.jsonl`) shows the real names, e.g.
  `mcp__mobile-mcp__mobile_list_elements_on_screen`.

## TODO(verify)

- Step `approve`: Claude Code asks before using servers from a project's `.mcp.json` (project-scope approval).
  Check the current behaviour and wording in the Claude Code version used for recording; adjust the sentence if it
  differs. (With `claude -p --mcp-config` there is no prompt; that is the lane, not what a teammate sees.)
- Step `agent`: rewrite from the real session (which elements it listed, any extra call). The terminal lines and
  the turns/time/cost line are replaced by the lane.
- Section 21 lectures are written by another writer; the opener only says "we connected Mobile MCP to Claude Code
  on one machine". Check it matches how 21.1 actually installed it.


## Recorded 2026-12-10

- AGENT real (5 turns, 13 s): list devices (both phones), foreground app, element list; terminal shows the answer lines.
