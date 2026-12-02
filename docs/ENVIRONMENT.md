# Environment and decisions

Baseline matches the brief: Expo ~58.0.26, React Native 0.88.1, React 19.3.0, expo-status-bar ~58.0.5, TypeScript ~6.0.3. master and m02-first-app point to 0138ec0; m02-start to 3d44190. Origin unchanged. Initial untracked .vscode/ remains untouched. No native ios/ or android/ folders exist. npm/package-lock.json; no Bun lock.

Initial shell Node: 22.14.0. Teaching branches require Node **24 LTS**, engines >=24 <25, .nvmrc/.node-version = 24. Verification uses installed fnm Node 24.23.0 without changing the global default.

~~~powershell
fnm env --shell powershell | Out-String | Invoke-Expression
fnm use 24
node --version
npm ci
npx expo start
~~~

Install Node 24 LTS first if unavailable. Other version managers are fine. Confirm v24 before installing.

Added runtime dependency: react-native-safe-area-context ~5.11.1 via npx expo install react-native-safe-area-context. Needed for M03/M04 safe-area learning; included in SDK 58 Expo Go. One provider is supplied at root. Added dev tools via npx expo install eslint eslint-config-expo --dev: eslint ^9.39.5, eslint-config-expo ~58.0.4. No unrelated or core upgrades.

M03 keeps portrait orientation. M04 changes app.json orientation to default for supported hosts. Restart Expo Go after switching modules; device or host settings can still restrict rotation. No standalone native orientation validation is claimed. If rotation is unavailable, compare two actual emulator sizes, Android split screen where supported, or two devices. Read actual window dimensions. Another emulator/device may be needed to cross 600 dp. Calculations alone do not validate reactive rendering. Optional web dependencies are not needed.

The local-state classroom selector is expressly provided educational infrastructure, not future marketplace navigation. Expo Router remains the choice for future real application routing.

## Official documentation consulted

- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/) and [LLM index](https://docs.expo.dev/llms.txt)
- [Safe areas SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/safe-area-context/)
- [App configuration SDK 58](https://docs.expo.dev/versions/v58.0.0/config/app/)
- [Lint setup](https://docs.expo.dev/guides/using-eslint/)
- [React Native Flexbox](https://reactnative.dev/docs/flexbox), [layout props](https://reactnative.dev/docs/layout-props), [Pressable](https://reactnative.dev/docs/pressable), [Alert](https://reactnative.dev/docs/alert), [Image](https://reactnative.dev/docs/image), [platform code](https://reactnative.dev/docs/platform-specific-code), [dimensions](https://reactnative.dev/docs/usewindowdimensions)

Some version-prefixed React Native reference URLs were unavailable; official current pages and installed 0.88.1 TypeScript definitions were used together. Read verification results before class.
