# Create Reusable Style Components

Module/lab: **m05-lab2**. Correct branch: **m05**. Estimated implementation: **20 minutes**.

Exact LearnWorlds activity title: **Create Reusable Style Components**.
Associated theory: **Style Text and Reuse the Rules**.

## Objectives

Centralize body/title/caption, compose native Text styles, type children and native props, preserve scaling and override precedence.

## Prerequisites and exact selector entry

M02 TypeScript/JSX and earlier module concepts. No earlier lab completion is required. In M06 the finished M05 components are supplied. Choose:

- Create Reusable Style Components

Back to exercises returns to the selector and resets mounted local state.

## Files to implement / permitted modifications

- src/theme/typography.ts
- src/components/AppText.tsx
- src/labs/m05/TypographyLab.tsx

These are the only files to stage for this exercise. All listed files must be implemented as described; there are no optional infrastructure edits. Files are relative to the project root.

## Read-only supplied resources — do not modify

- src/theme/theme.ts
- src/provided/ClassroomFonts.tsx
- App.tsx (root providers)
- src/provided/ExercisePreview.tsx and src/provided/exercises.ts (classroom infrastructure)
- package.json, package-lock.json, app.json (already compatible)

The existing imports/files render before the TODOs are finished. A no-op handler or unstyled component is intentional starter behavior. Keep the supplied preview and data; focus on the tasks below.

## Complete actual starter source

### src/theme/typography.ts

```ts
import type { TextStyle } from 'react-native';
export type TypographyVariant = 'body' | 'title' | 'caption';
// TODO M05.2.1: centralize the three measured variants here.
export const typography: Record<TypographyVariant, TextStyle> = {
  body: {}, title: {}, caption: {},
};
```

### src/components/AppText.tsx

```tsx
import { Text, type TextProps } from 'react-native';
import type { TypographyVariant } from '../theme/typography';

export type AppTextProps = TextProps & { variant?: TypographyVariant };
export default function AppText({ variant = 'body', children, style, ...props }: AppTextProps) {
  // TODO M05.2.2: base font + variant + consumer style, in that order. Forward native props.
  void variant;
  return <Text {...props} style={style}>{children}</Text>;
}
```

### src/labs/m05/TypographyLab.tsx

```tsx
import { ScrollView, StyleSheet, Text } from 'react-native';
import AppText from '../../components/AppText';

export default function TypographyLab() {
  // TODO M05.2.3: replace the three duplicated Text styles with AppText variants.
  // Keep the override example to demonstrate that a consumer style comes last.
  return <ScrollView contentContainerStyle={styles.screen}>
    <Text style={styles.title}>DoneWithIt</Text>
    <Text style={styles.body}>Good things deserve another chapter. This body copy must remain readable when system text is enlarged.</Text>
    <Text style={styles.caption}>Local collection only</Text>
    <AppText variant="caption" style={styles.override} testID="typography-override">Consumer override</AppText>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { padding: 24, gap: 16 },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 24 },
  caption: { fontSize: 13, lineHeight: 18 },
  override: { color: '#70410d', fontWeight: '700' },
});
```

## Numbered implementation tasks and measurable requirements

1. Complete typography.body with fontSize 16 and lineHeight 24. Complete title with size 26, lineHeight 32, weight 700. Complete caption with size 13, lineHeight 18 and theme.colors.muted.
2. Keep AppTextProps as TextProps plus an optional body/title/caption variant. Default to body and preserve all remaining native Text props.
3. Set a base theme text color and native default font: System on iOS, sans-serif on Android, with a fallback. Compose styles in this order: base, selected typography variant, consumer style.
4. Replace the three duplicated Text examples in TypographyLab with the corresponding AppText variants. Remove their unused duplicated style objects.
5. Keep the caption Consumer override example. Its #70410d consumer color and weight 700 must take precedence. Preserve the native testID and allowFontScaling behavior; do not set allowFontScaling false.

## Conceptual hints

TextProps already contains children and style (StyleProp<TextStyle>), so intersecting it preserves those types. Later entries in a style array override earlier entries. Text nesting is not equivalent to View-wide CSS inheritance.

## Expected visual and functional behavior

A consistent title, readable paragraph, smaller muted caption, and brown/bold consumer override.

## Representative tests and verification checklist

- [ ] The three variants have the specified size/line-height pairs.
- [ ] Consumer override is brown and bold rather than the caption default.
- [ ] testID reaches native Text, and native Text props remain accepted.
- [ ] At enlarged system font size, text wraps and the ScrollView remains usable.
- [ ] All static local assets load without internet.
- [ ] Test an available platform and record its window size.
- [ ] Review the difference between this starter's initial TODO behavior and the finished requirements.

## Common mistakes

Overriding the consumer style with the variant, accepting only a plain TextStyle, forgetting native props, disabling scaling.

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
git add src/theme/typography.ts src/components/AppText.tsx src/labs/m05/TypographyLab.tsx
git diff --cached --stat
git diff --cached
git commit -m "Implement M05 reusable typography and consumer overrides"
git push -u origin HEAD
```

Do not push to the public course upstream or the private reference repository. No pull request or merging a previous module is required.

## Official references

- https://reactnative.dev/docs/text
- https://reactnative.dev/docs/style
