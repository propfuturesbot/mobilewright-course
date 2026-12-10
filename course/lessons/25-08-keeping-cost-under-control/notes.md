# 25.8 notes

- Type: concept (CourseSmith only), ~4.5 minutes. No IDE segment.
- The only numbers used so far are REAL: lecture 1.2's session, from the `result` line of
  `course/video/public/01-02/agent-stream.jsonl`: `num_turns` 16, `duration_ms` 53883 (54 s), `total_cost_usd`
  0.56. The same stream shows heavy prompt caching (`cache_read_input_tokens` 726035), which is why scene 3 says
  caching makes rereading cheaper "but not free".
- Scene 2 has a bracketed TODO(verify) for the real cost and time of the 25.2 and 25.7 sessions (their stream
  `result` lines). Never estimate them; if the batch was not cheaper per scenario, say so.
- Rules 1-5 come from `docs/AI-WORKFLOW.md` ("Keeping the cost down", "Two ways for an agent to see the phone",
  "Agents in CI": the official guidance keeps agents out of CI; the after-failure workflow is this repo's own,
  optional addition) and `CLAUDE.md` ("read the screen as text").
- Section 22 (the Agent CLI) and section 32 (AI failure triage in CI) are other writers' sections; scenes 6 and 8
  only point at them.
- The last scene names 26.1 "Your first week: what you need to know".
