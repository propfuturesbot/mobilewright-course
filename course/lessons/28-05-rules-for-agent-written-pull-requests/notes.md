# 28.5 notes

- Type: concept. CourseSmith only (10 scenes, about 5 min). No recording.
- Facts: CLAUDE.md "Never commit, push, or change CI secrets. Leave changes in the working tree."; pull_request_template
  "If an agent wrote this: a person read every line and ran it"; docs/AI-WORKFLOW.md "The agent drafts. A person
  reviews."; ai-triage.yml `permissions: contents: read, pull-requests: write, actions: read` and `--allowedTools
  "Read,Grep,Glob,Bash(gh pr comment:*),Bash(gh pr view:*),Bash(gh pr diff:*)"`. The repo has no CODEOWNERS file
  (checked 2026-12-09): the narration says so.
- GitHub does not let a pull request's author approve it (true for every plan).
