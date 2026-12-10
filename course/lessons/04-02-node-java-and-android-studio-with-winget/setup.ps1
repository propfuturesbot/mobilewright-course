# Run these in PowerShell. Windows may ask for permission.

# 1. Node.js, the current LTS (we need 22.12 or newer)
winget install OpenJS.NodeJS.LTS

# 2. Java 17: Microsoft's build of OpenJDK
winget install Microsoft.OpenJDK.17

# 3. Android Studio, which brings the Android SDK
winget install Google.AndroidStudio

# 4. Git, to get the course project in lecture 4.5
winget install --id Git.Git -e --source winget

# 5. Open a NEW PowerShell window, then check
node -v
npm -v
java -version
git --version
