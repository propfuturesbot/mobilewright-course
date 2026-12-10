# 29.11 notes for the recording lane

- Type: concept (CourseSmith only, 9 scenes, about 4-5 min). Last lecture of section 29; scene 9 points to section 30.
- Facts: pr.yml's only secret is DD_API_KEY (each Datadog step has `if: env.DD_API_KEY != ''`); cloud.yml runs on
  schedule / by hand only and skips providers whose secret is empty; timeouts 30 (smoke), 45 (android shard),
  60 (ios-regression), 45 (cloud); `cancel-in-progress: true` in pr.yml; retention 14 (reports), 3 (blobs),
  30 (nightly-report). Secrets table: docs/CI.md.
- Scene 1 shows a malicious workflow line as a whiteboard drawing only; use the placeholder domain evil.example.

## TODO(verify)

- GitHub's rules on recording day: fork pull requests get no secrets (except GITHUB_TOKEN, read-only); default job
  limit 6 hours; standard runners free for public repos; macOS about 10x Linux per minute. No prices on screen.
