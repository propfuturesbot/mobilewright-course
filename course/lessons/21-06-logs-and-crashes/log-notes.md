# "Sign-in doesn't work": what I found

## Steps
1. Brew Stop open on the sign-in screen.
2. Typed demo@brewstop.app and a wrong password.
3. Tapped Sign in, and read the device logs
   from that moment on.

## On the screen
"Wrong email or password" (login-error).
Still on the sign-in form.

## Device logs (process com.mwcourse.brewstop)
No errors and no exceptions after the tap.

## Crash reports
None for Brew Stop.

## Verdict
Working as designed: a wrong password shows
an error. No crash, no bug.
