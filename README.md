# DoneWithIt — Student exercises

ESTIAM · 4XMOBIL · fourth-year software engineering. Frontend-only second-hand marketplace taught progressively. Current module: **m04**.

## Requirements and installation

Node.js **24 LTS**, npm, Git, and an SDK 58-compatible Expo Go on an available Android/iOS device or emulator. No backend, subscriptions or cloud builds required. Windows users do not need an iOS Simulator.

~~~sh
node --version
npm ci
npx expo start
~~~

Scan the QR code using compatible Expo Go. Confirm SDK support before class. Hermes remains the existing Expo default. See [environment](docs/ENVIRONMENT.md).

## Module branches and preserving work

Student master/M02 tags preserve the first app. m03 and m04 are independent starters. Commit work on a personal branch, or explicitly stash it with git stash push -u before switching. Never discard unfinished labs.

~~~sh
git switch m03
git switch -c my-m03-work
# Later, after committing or stashing:
git switch m04
npm ci
npx expo start --clear
~~~

Tap the activity title in the classroom menu. Back to exercises resets local state. M04 integration has separate Welcome and Image entries.

The m04 starter contains no M03 corrections. Keep the two repositories separate.

## Work and verify

Search TODO M03 / TODO M04. Valid placeholders and empty styles mark tasks. Read the brief and modify listed files only. Provided selector/provider/data are infrastructure, not completed exercises.

~~~sh
npx expo lint
npx tsc --noEmit
npx expo-doctor
npx expo export --platform android
~~~

Export checks bundling only. Test native alerts, feedback, safe areas and resizing on a device; record platform and sizes. See [M03 guide](docs/m03/README.md) and [M04 guide](docs/m04/README.md).

## Structure

~~~text
App.tsx                   provider + preview
src/provided/             supplied selector, registry, typed data
src/labs/m03/, m04/        temporary exercise screens
src/screens/              Welcome / Image screens retained after M04
assets/branding/, images/ original bundled images
docs/m03/, docs/m04/      guides and separate briefs
~~~

Student branches contain only their module source; the other guide explains how to switch. Classroom preview is separate from future app navigation. M05 components, M06 lists, M07 inputs and M08 forms are deferred.

## Technical difficulties

Save work, then report branch/commit (git rev-parse --short HEAD), node/npm versions, platform/Expo Go version, exact failing command, full error and reproduction steps. Add a screenshot if useful, omit credentials. Try npm ci and npx expo start --clear after changing branches. Do not silently upgrade SDK dependencies. See [asset license](docs/ASSETS.md).
