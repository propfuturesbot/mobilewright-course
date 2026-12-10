# Run PowerShell as Administrator

# 1. Is the Windows Hypervisor Platform on?
Get-WindowsOptionalFeature -Online `
  -FeatureName HypervisorPlatform

# 2. Turn it on, then restart the computer
Enable-WindowsOptionalFeature -Online `
  -FeatureName HypervisorPlatform -All
Restart-Computer

# 3. After the restart: can the emulator use it?
emulator -accel-check

# 4. Create a Pixel 8 (API 36) in Device Manager, start it
adb devices
