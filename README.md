# NEET Countdown (Android)

> **[⬇️ Download the latest Android APK](https://github.com/bhasinaryan01-hash/Neet-countdown-2027/releases/latest/download/NEET-Countdown.apk)**
>
> Or open the [Releases page](https://github.com/bhasinaryan01-hash/Neet-countdown-2027/releases) to find the latest build.

## Build the v2.5 source ZIP

1. Upload `NEET-Countdown-v2.5.zip` from this project to the repository's top-level (root) folder. Keep the filename exactly as shown.
2. The **Build NEET Countdown v2.5 APK** workflow starts automatically after the ZIP is uploaded. You can also open **Actions → Build NEET Countdown v2.5 APK → Run workflow**.
3. When the run succeeds, the APK is published to **Releases** as `NEET-Countdown.apk`. The run also keeps a temporary workflow artifact named `NEET-Countdown-APK`.

The workflow extracts the archive, builds the Vite app, generates the Android project with Capacitor, and assembles a debug APK.

## Supabase setup

If your source version uses Supabase, add these repository secrets before building:
- `VITE_SUPABASE_URL`: the root Supabase Project URL (do not append `/rest/v1` or `/auth/v1`).
- `VITE_SUPABASE_ANON_KEY`: the project's publishable/anon key. Never use a service-role key in the app.

## Local development

Inside the extracted `NEET-Countdown` folder:
- `npm install`
- `npm run dev -- --host 0.0.0.0`
- `npm run build`

## Notes

- The APK produced by this workflow is a debug build, not a Play Store release-signed build.
- Back up local app data before reinstalling; uninstalling or clearing storage can erase it.
