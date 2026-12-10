# 32.4 Running Claude Code in GitHub Actions

motioncraft_preset: dashboard-loop
guaranteed_scenes: [board_metaphor, diagram_moves, board_narrative_scene]

1 (whiteboard metaphor: a smoke detector on a ceiling; nothing happens until smoke appears, then it rings): "A smoke detector does nothing all day. It doesn't cost you anything, and you forget it's there. It only acts when there's smoke. That's exactly how we want our triage agent to behave in CI."

2 (MotionCraft diagram that builds: 'Pull request' workflow with jobs rules, android-smoke, ios-smoke -> ends 'failure' -> triggers 'AI failure triage' workflow -> 'download report-* artifacts' -> 'Claude Code + triage-failure skill' -> 'one comment on the pull request'): "So here's the chain. The pull request workflow runs, as you know it from section 29. If it fails, a second workflow starts. It downloads the reports the failed run uploaded, starts Claude Code with the triage failure skill, and posts one comment on the pull request."

3 (whiteboard story: a green pull request passes by the detector, nothing happens; a red one passes and the alarm rings): "And if the run was green? Nothing happens. No agent, no tokens. The detector stays quiet."

4 (whiteboard: two separate files side by side, "pr.yml" and "ai-triage.yml", with a thin arrow from the first to the second labelled "only on failure"): "Notice it's a separate workflow, not one more job inside the pull request workflow. That keeps the two apart. The tests never wait for the agent, the agent gets its own permissions, and if you ever want to switch it off, you delete one file."

5 (whiteboard: a note 'workflow_run' pinned to the second workflow): "The whole thing lives in one file, ai triage dot yml. It's short, and almost every line in it is a safety decision. Let's read it."
