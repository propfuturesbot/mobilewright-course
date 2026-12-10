# "Sign-in doesn't work": what I found

Device: Android emulator Pixel_8_API_36 (Android 16).

## Steps
1. Brew Stop open on the sign-in screen.
2. Typed demo@brewstop.app and the wrong password
   wrong-password-123. Sign in became enabled.
3. In one batch: tapped Sign in, then read the device
   logs for process com.mwcourse.brewstop (limit 50).
4. Read the screen, then listed the crash reports.

## On the screen
"Wrong email or password" (id login-error) under the form.
Still on the sign-in screen; email kept, password masked.

## Device logs (process com.mwcourse.brewstop)
Only two entries, both from the keyboard animation:
- Error, FrameTracker: "force finish cuj, time out:
  IME_INSETS_SHOW_ANIMATION"
- Warning, FrameTracker: "Missed SF frame: JANK_COMPOSER"

These are frame-timing noise from the system, not app errors.
No exceptions, no stack traces, nothing about sign-in.

## Crash reports
None. mobile_list_crashes returned an empty list.

## Verdict
Working as designed: a wrong password shows a clear error
and the app stays up. Not a bug. Ask the user which password
they typed; the demo account's password is coffee123.
