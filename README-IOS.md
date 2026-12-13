# Softinsta iOS wrapper preparation

This package is prepared to wrap the existing React/Vite app with Capacitor.
It is **not a signed IPA** and does not contain Apple signing certificates.

## Build the iOS project (requires macOS/Xcode or a cloud macOS builder)

1. Upload this project to a GitHub repository or a supported cloud build service.
2. Run:
   ```bash
   npm install
   npm run build
   npx cap add ios
   npx cap sync ios
   ```
3. Open `ios/App/App.xcworkspace` in Xcode on a Mac.
4. Set a unique Bundle Identifier (default: `com.softinsta.app`).
5. Configure Apple signing with your Apple Developer team.
6. Archive and export the app as an IPA, or use a cloud macOS build service with
   your Apple signing credentials.

## iPhone-only reality

An iPhone can edit/upload the project and manage a cloud build, but it cannot run
Xcode or create/sign an iOS IPA locally. A signed IPA requires an iOS build on
macOS and valid signing credentials.

## Important product limitations

The current app is a frontend demo. Privacy toggles only change local UI state.
Hide Seen, Hide Online, Hide Typing, Hide Story View, Private Account and Ghost
Mode are not enforced against a real social backend. Real accounts, messaging,
media upload, storage, moderation, and privacy enforcement still need backend work.

The project uses Capacitor 6 packages. Use matching Capacitor package versions
when adding native plugins.
