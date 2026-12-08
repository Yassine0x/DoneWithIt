# DoneWithIt — M06 student starter

ESTIAM · 4XMOBIL · fourth-year software engineering. Make Marketplace Lists Useful, Not Just Visible. Node.js **24 LTS**, npm, Git and SDK 58-compatible Expo Go. Frontend only, local data and bundled illustrations. No account, backend or cloud build required.

## Run

```powershell
fnm env --shell powershell | Out-String | Invoke-Expression
fnm use 24
npm ci
npx expo start
```

Other Node version managers are fine. Confirm node --version begins with v24. The inherited Yarn packageManager field was corrected to npm on these new branches, matching package-lock.json and the required npm ci workflow. No earlier branch was changed.

## Module and independent previews

Current branch: m06. Open each exact activity title in the classroom menu. Back to exercises remounts the selector and resets local preview state. M06 has separate Account and Listings entries for its third lab.

M05 has four independent labs. M06 supplies completed earlier-module components and does not require merging your M05 work. Its own list labs remain unfinished starters.

- [Current module guide](docs/m06/README.md)
- [Safe branch/fork workflow](docs/STUDENT_WORKFLOW_M05_M06.md)
- [Environment and compatibility](docs/M05_M06_ENVIRONMENT.md)
- [Local asset rights](docs/ASSETS.md)

## Architecture

src/labs/m06/ contains temporary labs. src/components/ contains editable M05 components or supplied M06 prerequisites. src/theme/ and src/data/ hold small typed design values and deterministic local data. src/screens/ contains retained marketplace screens. src/provided/ is supplied classroom infrastructure, distinct from future Expo Router application navigation.

Each lab owns its scroll container. The classroom preview gives it bounded non-scrollable space and safe left/right/bottom edges; its header owns top. A vertical FlatList is never wrapped by a vertical ScrollView. M06 supplies GestureHandlerRootView outside the existing SafeAreaProvider. ClassroomFonts preloads the local Ionicons font once through Expo useFonts before opening the menu; it is supplied infrastructure, not an exercise. Earlier-module sources/docs remain historical context and are not extra current-module activities.

## Verify and report a problem

```sh
npm ci
npx expo lint
npx tsc --noEmit
npx expo-doctor
npx expo export --platform android
```

Export is a bundle check, not an iOS/native usability test. Save work and report branch/commit, node/npm/Expo Go versions, platform/window size, exact command/error and reproduction steps. Do not silently upgrade SDK or use npm audit fix --force. Follow each lab checklist. Later modules' forms, navigation, backend and authentication are out of scope.

[Starter verification](docs/M05_M06_VERIFICATION.md)
