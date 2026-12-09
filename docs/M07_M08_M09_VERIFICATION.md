# Verification — M09 student

Node.js 24.23.0 LTS; npm 11.21.3; Windows PowerShell. All commands below were executed in this module branch.

| Command | Exit code | Seconds |
|---|---:|---:|
| npm ci | 0 | 57.0 |
| npx expo lint | 0 | 2.63 |
| npx tsc --noEmit | 0 | 1.31 |
| npx expo-doctor | 1 | 2.41 |
| npx expo export --platform android | 0 | 9.06 |

Expo Doctor: 19/20 checks pass. The inherited dependency version check recommends Expo ~58.1.2, React Native 0.88.2 and expo-status-bar ~58.0.6. The baseline intentionally remains Expo 58.0.26, React Native 0.88.1 and expo-status-bar 58.0.5. No SDK migration or warning exclusions were added.

npm ci reports four inherited audit findings (three moderate, one critical). ESLint 9.39.5 is reported deprecated. No forced audit upgrade was performed. See raw logs for the current results.

## Android runtime checks actually executed

Expo Go 58.0.6 (version code 468), Pixel Fold API 35 AVD, Android emulator. These are development preview checks, not a production performance benchmark.

- Message starter mounts with completed interaction prerequisites and unfinished row refinements.
- Category starter mounts with default picker and explicit custom-renderer TODOs.
- Snippet practice starter mounts with numbered TODOs.
- All three exercises mount independently and reset after Back to exercises.

Additional check: PASS: workspace snippet JSON syntax, three typed TSX scopes/prefixes and intentionally incomplete TODO bodies.

## Limits

No iOS, physical-device, production-build or complete TalkBack/VoiceOver test was performed. Snippet expansion is checked from actual workspace definitions and TypeScript when recorded; the VS Code IntelliSense UI itself is not automated. Starter objectives are intentionally incomplete and only starter rendering/isolation is claimed. Full scenario behavior applies to the reference.
