# Implement Icons and Platform Styles

Module/lab: **m05-lab3**. Correct branch: **m05**. Estimated implementation: **20 minutes**.

Exact LearnWorlds activity title: **Implement Icons and Platform Styles**.
Associated theory: **Add Icons and Platform-Specific Styles**.

## Objectives

Use typed glyph names, separate icon/container sizes and colors, distinguish decoration from meaningful status, and justify platform-specific styles.

## Prerequisites and exact selector entry

M02 TypeScript/JSX and earlier module concepts. No earlier lab completion is required. In M06 the finished M05 components are supplied. Choose:

- Implement Icons and Platform Styles

Back to exercises returns to the selector and resets mounted local state.

## Files to implement / permitted modifications

- src/components/Icon.tsx
- src/labs/m05/IconsPlatformLab.tsx

These are the only files to stage for this exercise. All listed files must be implemented as described; there are no optional infrastructure edits. Files are relative to the project root.

## Read-only supplied resources — do not modify

- src/theme/theme.ts
- node_modules/@react-native-vector-icons/ionicons
- src/provided/ClassroomFonts.tsx
- App.tsx (root providers)
- src/provided/ExercisePreview.tsx and src/provided/exercises.ts (classroom infrastructure)
- package.json, package-lock.json, app.json (already compatible)

The existing imports/files render before the TODOs are finished. A no-op handler or unstyled component is intentional starter behavior. Keep the supplied preview and data; focus on the tasks below.

## Complete actual starter source

### src/components/Icon.tsx

```tsx
import type { ComponentProps } from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export type IconProps = {
  name: IconName; size?: number; color?: string; backgroundColor?: string; accessibilityLabel?: string;
};
export default function Icon({ name, size = 40, color = '#ffffff', backgroundColor = '#285c70', accessibilityLabel }: IconProps) {
  // TODO M05.3.1: circular container, typed glyph, foreground and background colors, accessibility.
  void name; void color; void backgroundColor;
  return <View style={{ width: size, height: size }}><Text>{accessibilityLabel ?? 'Icon TODO'}</Text></View>;
}
```

### src/labs/m05/IconsPlatformLab.tsx

```tsx
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from '../../components/Icon';

export default function IconsPlatformLab() {
  // TODO M05.3.2: label actual Platform.OS, then use Platform.select for panel padding and radius.
  return <ScrollView contentContainerStyle={styles.screen}>
    <Text>Platform: TODO</Text>
    <View style={styles.panel}>
      <View style={styles.row}><Icon name="pricetag-outline" /><Text>Local marketplace</Text></View>
      <View style={styles.row}><Icon name="mail-outline" size={48} color="#ffffff" backgroundColor="#70410d" /><Text>Messages preview</Text></View>
      <Icon name="checkmark-circle" accessibilityLabel="Local collection available" />
    </View>
    <Text>Icons with adjacent text are decorative. The standalone status needs a label.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { padding: 24, gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  panel: { gap: 16, backgroundColor: '#ffffff' /* TODO M05.3.2 */ },
});
```

## Numbered implementation tasks and measurable requirements

1. Replace the Icon placeholder with the default dynamic Ionicons component inside a centered circular View. Keep the existing typed IconName and public props.
2. Default size to 40 dp, color to white and backgroundColor to #285c70. Container width/height equal size; radius equals size / 2; glyph size equals size * 0.55.
3. If accessibilityLabel is absent, hide the decorative wrapper subtree from assistive technology. If present, expose one image role and label while keeping the glyph itself decorative.
4. In IconsPlatformLab, show Platform.OS. Use panel padding 20/radius 16 on iOS and padding 16/radius 8 on Android and the fallback. Preserve 16 dp panel gaps.
5. Verify the 40 dp tag icon, the 48 dp brown mail icon with adjacent labels, and the standalone labelled Local collection available status. These static previews are not buttons.

## Conceptual hints

Use the package default import path, not /static, for Expo Go. Derive icon names from the supplied component type. A visual circle is not automatically an interactive control.

## Expected visual and functional behavior

Two readable text-and-icon rows and one labelled status, with a restrained platform-aware panel.

## Representative tests and verification checklist

- [ ] The glyphs render from local bundled font data in Expo Go.
- [ ] The 40 dp circle has a 22 dp glyph; the 48 dp circle has a 26.4 dp glyph.
- [ ] Text-adjacent icons are decorative; the standalone status has one meaningful label.
- [ ] The actual platform and its matching panel treatment appear.
- [ ] All static local assets load without internet.
- [ ] Test an available platform and record its window size.
- [ ] Review the difference between this starter's initial TODO behavior and the finished requirements.

## Common mistakes

String-typing every arbitrary icon name, announcing duplicate glyph/text labels, using /static in Expo Go, inventing fake press handlers.

## Technical verification

```sh
npm ci
npx expo lint
npx tsc --noEmit
npx expo-doctor
npx expo export --platform android
```

A known preserved doctor warning is documented separately; do not silently change SDK. Export alone does not validate gestures, native appearance or accessibility. Do not claim iOS testing without an actual iOS runtime.

## Commit and push only your permitted changes

First verify that origin points to your personal fork. Preserve previous work as described in ../STUDENT_WORKFLOW_M05_M06.md.

```sh
git status
git add src/components/Icon.tsx src/labs/m05/IconsPlatformLab.tsx
git diff --cached --stat
git diff --cached
git commit -m "Implement M05 typed icons and platform panel styles"
git push -u origin HEAD
```

Do not push to the public course upstream or the private reference repository. No pull request or merging a previous module is required.

## Official references

- https://raw.githubusercontent.com/oblador/react-native-vector-icons/master/docs/SETUP-EXPO.md
- https://reactnative.dev/docs/platform-specific-code
- https://reactnative.dev/docs/accessibility
