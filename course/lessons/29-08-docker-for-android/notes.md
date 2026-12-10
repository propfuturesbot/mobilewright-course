# 29.8 notes for the recording lane

- Type: demo. Opener (3 scenes, about 75 s) + IDE segment `29-08-code`, file `docker.sh.txt` (bash) shown as
  docker.sh: the `docker run` command from docs/CI.md ("Running in Docker"), split one flag per line, with ONE change:
  `--project=android` added, so the lecture runs the Android half only. Reason (said in narration): one cloud
  process with both projects can wait forever for the second platform (TestingBot README "Current limitations";
  docs/VERIFIED.md issue 10 is the local version). docs/CI.md is unchanged.
- Facts from docs/CI.md only: image `ghcr.io/mobile-next/mobilewright`, useful for cloud runs on any CI, needs no
  Android SDK, cannot run an iPhone simulator. "Not yet run from this repository."
- Not used by this repo's workflows (COURSE.md 29.8).
- One MANUAL run (`docker`).

## TODO(verify)

- The whole command has never been run. Needs Docker + a TestingBot account; pulling the image is a download (ask the
  owner). Check: the image's entrypoint is `mobilewright` (the args start with `test`), it runs on Apple silicon,
  and the mounted repo's node_modules (installed on macOS) do not break it inside Linux.
- Terminal is a placeholder.

## Recorded 2026-12-10

- Image: `mobilewright:1.0.1`, built by main from mobile-next's Dockerfile with the owner's approval (the ghcr image
  is "unauthorized"). docker.sh.txt rewritten: build comment, `--entrypoint npx`, local tag. Real run in `docker`
  (expect fail): 1 passed, 5 failed (TestingBot openUrl + resetGeolocation), 52 s. First try with the image's own
  entrypoint failed at load (two Playwright Test copies): narrated in `why_image`. docs/CI.md + VERIFIED 41 updated.
- The CourseSmith opener may still name the ghcr image as pullable: not changed (openers are another lane's).
