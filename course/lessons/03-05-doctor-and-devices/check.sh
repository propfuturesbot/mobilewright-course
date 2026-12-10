# 1. The whole environment, one line per check
npx mobilewright doctor

# 2. Break one thing on purpose, in this terminal only
unset ANDROID_HOME
npx mobilewright doctor

# 3. Fix it: a new terminal reads ~/.zshrc again
echo $ANDROID_HOME
npx mobilewright doctor

# 4. The phones Mobilewright can see right now
npx mobilewright devices
