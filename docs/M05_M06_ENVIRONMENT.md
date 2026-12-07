# M05 / M06 compatibility record

Preserved reference: Expo ~58.0.26 (SDK 58), React Native 0.88.1, React 19.3.0, TypeScript ~6.0.3. Node 24 LTS, verified with 24.23.0 / npm 11.21.3. No native ios/ or android/ project was created. Portrait/default orientation configuration from M04 is preserved.

## M05

A single icon family: @react-native-vector-icons/ionicons 14.0.0 (manifest ^14.0.0) plus SDK-compatible expo-font ~58.0.12. Installed with:

```sh
npx expo install @react-native-vector-icons/ionicons expo-font --npm
```

The default dynamic import bundles the font. Supplied ClassroomFonts preloads it once with Expo useFonts before icons mount, avoiding the late native-loader failure observed in SDK 58 Expo Go. No /static entry, custom font download, native development build or static font plugin is needed for Expo Go. The CLI automatically added icon/font config plugins; those new static-embedding plugins were removed as unnecessary for this dynamic setup. The original app configuration is retained. The deprecated @expo/vector-icons wrapper was not introduced.

The image/shape assets remain the four original local CC0 PNGs documented in ASSETS.md. Ionicons is distributed by its package under its own MIT license; dependency licenses are not replaced by the image CC0 dedication. No extra product photo was added.

## M06

Installed only for the swipe lab, through Expo's SDK resolver:

```sh
npx expo install react-native-gesture-handler react-native-reanimated react-native-worklets --npm
```

Expected installed SDK 58 set: react-native-gesture-handler ~3.3.0, react-native-reanimated 4.7.1, react-native-worklets 0.13.0; package-lock.json records actual resolutions. GestureHandlerRootView wraps the existing SafeAreaProvider once. babel-preset-expo configures Worklets automatically when the packages are installed; no duplicate Babel plugin is added. ReanimatedSwipeable uses the maintained API, not legacy Swipeable. These SDK-compatible native modules are included in Expo Go.

## Preserved warnings

SDK 58.0.26 previously produced an expo-doctor recommendation for ~58.1.1 and npm audit findings (including cross-spawn). These are not silently upgraded or suppressed. Actual new verification logs distinguish baseline warnings from new ones.

The earlier WelcomeScreen keeps ImageBackground as required by M04; React Native now warns that it is deprecated. It is an earlier-module prerequisite, not a new recommended API. M05 shadows teach iOS native shadow props and Android elevation separately; boxShadow is a distinct New Architecture option with platform/version restrictions, not a synonym.

## Official references

- [SDK 58](https://docs.expo.dev/versions/v58.0.0/) and [documentation index](https://docs.expo.dev/llms.txt)
- [Icons for Expo](https://docs.expo.dev/guides/icons/)
- [RNVI Expo dynamic loading](https://raw.githubusercontent.com/oblador/react-native-vector-icons/master/docs/SETUP-EXPO.md)
- [SDK 58 gestures](https://docs.expo.dev/versions/v58.0.0/sdk/gesture-handler/)
- [SDK 58 Reanimated](https://docs.expo.dev/versions/v58.0.0/sdk/reanimated/)
- [ReanimatedSwipeable](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/)
- [React Native shadows](https://reactnative.dev/docs/shadow-props), [Text](https://reactnative.dev/docs/text), [FlatList](https://reactnative.dev/docs/flatlist)
