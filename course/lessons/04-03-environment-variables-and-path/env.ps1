# Android Studio's setup wizard put the SDK here
$sdk = "$env:LOCALAPPDATA\Android\Sdk"

# 1. ANDROID_HOME, saved for your user
[Environment]::SetEnvironmentVariable(
  "ANDROID_HOME", $sdk, "User")

# 2. adb (platform-tools) and emulator on your PATH
$path = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable(
  "Path", "$path;$sdk\platform-tools;$sdk\emulator", "User")

# 3. JAVA_HOME: the folder above java's bin folder
$java = (Get-Command java).Source
[Environment]::SetEnvironmentVariable(
  "JAVA_HOME", (Split-Path (Split-Path $java)), "User")

# 4. Close EVERY PowerShell window, open a new one
echo $env:ANDROID_HOME
echo $env:JAVA_HOME
adb version
