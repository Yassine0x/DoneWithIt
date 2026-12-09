# Verification — M08 student

Node.js 24.23.0 LTS; npm 11.21.3; Windows PowerShell. All commands below were executed in this module branch.

| Command | Exit code | Seconds |
|---|---:|---:|
| npm ci | 0 | 83.17 |
| npx expo lint | 0 | 2.94 |
| npx tsc --noEmit | 0 | 1.53 |
| npx expo-doctor | 1 | 2.84 |
| npx expo export --platform android | 0 | 8.73 |

Expo Doctor: 19/20 checks pass. The inherited dependency version check recommends Expo ~58.1.2, React Native 0.88.2 and expo-status-bar ~58.0.6. The baseline intentionally remains Expo 58.0.26, React Native 0.88.1 and expo-status-bar 58.0.5. No SDK migration or warning exclusions were added.

npm ci reports four inherited audit findings (three moderate, one critical). ESLint 9.39.5 is reported deprecated. No forced audit upgrade was performed. See raw logs for the current results.

## Android runtime checks actually executed

Expo Go 58.0.6 (version code 468), Pixel Fold API 35 AVD, Android emulator. These are development preview checks, not a production performance benchmark.

- Create the Login Form: starter mounts with labelled controls and intentionally incomplete objectives.
- Implement Validation Rules: starter mounts with labelled controls and intentionally incomplete objectives.
- Build the Form Component Library: starter mounts with labelled controls and intentionally incomplete objectives.
- Create the Edit Listing Screen: starter mounts with labelled controls and intentionally incomplete objectives.
- All four exercises mount independently and Back to exercises returns to the selector.

## Limits

No iOS, physical-device, production-build or complete TalkBack/VoiceOver test was performed. Snippet expansion is checked from actual workspace definitions and TypeScript when recorded; the VS Code IntelliSense UI itself is not automated. Starter objectives are intentionally incomplete and only starter rendering/isolation is claimed. Full scenario behavior applies to the reference.
