# 30.8 notes for the recording lane

- Type: demo. Opener (3 scenes, about 1.5 min) + IDE segment `30-08-code`, file `cloud.yml` (yaml), code from
  `cloud.yml` in this folder: the real .github/workflows/cloud.yml with long lines re-wrapped (first comment, the
  `runs-on` comment moved above it, `description: >-`, and the two `run: >-` lines). Parsed with Ruby's YAML: the
  excerpt loads to exactly the same data as the real file.
- Everything on GitHub is MANUAL (the repo has never been pushed). Stills: public/30-08/github-secrets.png,
  github-cloud-run.png, github-cloud-artifact.png (label GITHUB). The `dispatch` terminal is a placeholder job list.

## TODO(verify)

- The repo has never run on GitHub: the whole workflow, including `secrets[matrix.key]` lookup and the skip step,
  must be proven in a real run before recording.
- Step `caution`: the testingbot matrix job runs both projects in one process with MW_WORKERS '2'. The TestingBot
  README says the iOS project may never get a device unless workers > projects. If the real run waits on iOS, the
  workflow needs MW_WORKERS '3' or two runs (`--project=android`, `--project=ios`); that is a change to .github/, not
  made by this writer.
- Allure step uses `npx --yes allure-commandline` (needs Java; setup action installs Java 17). Confirm it builds.
- Job display names in the run page ("cloud (testingbot)") and durations: replace from the real run.

## Recorded 2026-12-10

- No cloud secrets in the repo (only the user can add them). Dispatched cloud.yml (run 48601500857, @smoke): 3 jobs green, each 'No secrets for <target>; skipping.', all other steps skipped, no artifact. secrets/run/artifact steps re-narrated around that; stills github-cloud-run.png (actor blurred) + github-cloud-job.png. Re-record dispatch with TestingBot secrets once added.
