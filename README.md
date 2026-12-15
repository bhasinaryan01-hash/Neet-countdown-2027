# NEET Countdown (Android)

> **[⬇️ Download the latest Android APK](https://github.com/bhasinaryan01-hash/Neet-countdown-2027/releases/latest/download/NEET-Countdown.apk)**
>
> Or open the [Releases page](https://github.com/bhasinaryan01-hash/Neet-countdown-2027/releases) to find the latest build.

## Features

- Opens directly to the NEET Countdown dashboard; no account or login required.
- Countdown, syllabus tracker, question and mock-test progress.
- Daily study reminders on the installed Android app.
- Progress is saved locally on this device.

## Build the APK

The **Build NEET Countdown APK** workflow runs automatically when app source files are pushed to the main branch. You can also open **Actions → Build NEET Countdown APK → Run workflow**.

The workflow builds the Vite app, generates the Android project with Capacitor, and assembles a debug APK. The latest APK is published to **Releases** as `NEET-Countdown.apk`.

## Local development

- `npm install`
- `npm run dev -- --host 0.0.0.0`
- `npm run build`

## Notes

- No Supabase credentials are required for the no-login app.
- Progress is stored on this device only; it does not sync between devices.
- Back up local app data before reinstalling; uninstalling or clearing storage can erase it.
- The APK produced by this workflow is a debug build, not a Play Store release-signed build.
