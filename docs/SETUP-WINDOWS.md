# Setup on Windows 11

**Windows runs the Android half on your machine. iOS cannot run on Windows**: the iPhone simulator needs a Mac. You run the iOS half on cloud devices instead, with the same tests. See [iOS from Windows](#ios-from-windows).

Run the commands in **PowerShell**. After each step there is a **Check** command. Do not move on until it passes.

## 1. Node.js

```powershell
winget install OpenJS.NodeJS.LTS
```

Open a new PowerShell window.

**Check**

```powershell
node -v
```

It must print `v22.12.0` or higher.

## 2. Java 17

```powershell
winget install Microsoft.OpenJDK.17
```

**Check** (in a new window)

```powershell
java -version
```

## 3. Android Studio and the SDK

```powershell
winget install Google.AndroidStudio
```

Open Android Studio once and finish its setup wizard. It installs the Android SDK to `%LOCALAPPDATA%\Android\Sdk`.

In Android Studio: **More Actions → SDK Manager**. Make sure these are installed:

- SDK Platforms: Android 16 (API 36)
- SDK Tools: Android SDK Build-Tools, Android SDK Platform-Tools, Android Emulator

## 4. Environment variables

Run PowerShell **as Administrator**:

```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
```

```powershell
$sdk = "$env:LOCALAPPDATA\Android\Sdk"
[Environment]::SetEnvironmentVariable("Path", "$([Environment]::GetEnvironmentVariable('Path','User'));$sdk\platform-tools;$sdk\emulator", "User")
```

Close every PowerShell window and open a new one. Variables only reach new windows.

**Check**

```powershell
echo $env:ANDROID_HOME
```

```powershell
adb version
```

## 5. Hardware acceleration (for the emulator)

Skip this step if you will only use a real Android phone over USB.

Run PowerShell **as Administrator**:

```powershell
Enable-WindowsOptionalFeature -Online -FeatureName HypervisorPlatform -All
```

Restart the computer.

## 6. Create and start an emulator

In Android Studio: **More Actions → Virtual Device Manager → Create Device**. Pick **Pixel 8** and the **API 36** system image. Press the play button to start it. Leave it running.

**Check**

```powershell
adb devices
```

It lists one `emulator-…` device.

## 7. Get the project

Install Git first if you don't have it: `winget install Git.Git`, then open a new PowerShell window.

```powershell
git clone <your copy of this repository>
cd mobilewright-course
npm ci
```

## 8. Check the environment

```powershell
npx mobilewright doctor
```

```powershell
npx mobilewright devices
```

The second lists your Android emulator. There is no iOS section on Windows; that is expected, because there is no Xcode to check.

## 9. Run the Android smoke tests

```powershell
npx mobilewright test --project=android --grep "@smoke"
```

Open the report:

```powershell
npm run report
```

## Commands that differ from a Mac

The test code, the config and every `npx mobilewright …` command are the same. Only setting a variable for one terminal differs:

| Mac or Linux | Windows PowerShell |
| --- | --- |
| `export MW_TARGET=testingbot` | `$env:MW_TARGET="testingbot"` |
| `MW_TARGET=testingbot npm test` | `$env:MW_TARGET="testingbot"; npm test` |
| `unset MW_TARGET` | `Remove-Item Env:MW_TARGET` |

Or put the values in a `.env` file in the project folder. That works the same on every system.

## iOS from Windows

Run the iOS tests on a cloud provider's devices. The tests do not change; only the target does.

1. Create a TestingBot account and copy your key and secret. TestingBot offers iPhone simulators, so the demo app's simulator build works without a signed app.
2. Put them in `.env`:

   ```
   MW_TARGET=testingbot
   TESTINGBOT_KEY=your-key
   TESTINGBOT_SECRET=your-secret
   ```

3. Run:

   ```powershell
   npx mobilewright test --project=ios --grep "@smoke"
   ```

Cloud devices cost money after any trial ends. Check the provider's current pricing first. See [CLOUD.md](CLOUD.md) for the other providers. This path is not yet verified on a device.

## Troubleshooting

| What you see | Cause | Fix |
| --- | --- | --- |
| `Unsupported platform: win32-x64` | An old Mobilewright version | `npm ci` in this project; do not use a globally installed copy |
| `adb` is not recognised | PATH not updated, or an old window | Step 4, then open a new PowerShell window |
| `echo $env:ANDROID_HOME` prints nothing | Variable set in an old window | Open a new PowerShell window |
| The emulator is extremely slow or will not start | Hardware acceleration is off | Step 5, then restart. Also check virtualisation is enabled in the BIOS |
| `npx mobilewright devices` shows nothing | The emulator is not running | Start it in Virtual Device Manager and wait for the home screen |
| `npm ci` is very slow | Antivirus scanning `node_modules` | Add the project folder to Windows Security exclusions |
| `running scripts is disabled on this system` | PowerShell execution policy | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| `emu geo fix: KO: unknown command` (location tests) | The emulator console wants an auth token | `Set-Content "$env:USERPROFILE\.emulator_console_auth_token" ""`, then restart the emulator |
| iOS tests fail with "no device" | iOS cannot run locally on Windows | Use the cloud path above |
