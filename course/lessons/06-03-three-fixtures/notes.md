# 6.3 notes

- Recipe: opener (CourseSmith short) + IDE segment `course/video/lectures/06-03-code/spec.json`.
- **Render blocker:** test.spec.ts is 22 lines after wrapping to 68 characters. CodeWalk fits at most
  16 lines at the 22 px minimum font when a run step (terminal) exists, so `codewalk.py --render` will
  throw "Code too wide/tall". Needs a renderer change (scroll to focus, or hide the terminal outside run
  steps) or an owner decision to split the file. Not changed here.
- App starts on the sign-in screen, fields empty, Remember me off.
- No deliberate failure in this lecture (only a pass run).
- Stills: `06-03/ios-login.png`, `android-login.png`.
- The recording should keep the relaunch between tests visible (trim less aggressively than usual):
  the narration points at the app closing and opening twice.
- Bundle ID `com.mwcourse.brewstop` (same on both platforms), from the verified script.
- `device.getForegroundApp`, `app.bundleId`, `setOrientation`, `openUrl`, `clearData` are named as in
  the verified 6.3 script; only `getForegroundApp` and `bundleId` run in this file.
- TODO(verify): the run order in the terminal (by worker) and the timings; replaced by real output.
