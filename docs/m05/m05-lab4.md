# Build Button, Card, and ListItem Components

Module/lab: **m05-lab4**. Correct branch: **m05**. Estimated implementation: **30 minutes**.

Exact LearnWorlds activity title: **Build Button, Card, and ListItem Components**.
Associated theory: **Organize Styles Into Reusable UI Components**.

## Objectives

Compose small typed components with centralized values, feedback, disabled input, flexible card widths and multi-line list rows.

## Prerequisites and exact selector entry

M02 TypeScript/JSX and earlier module concepts. No earlier lab completion is required. In M06 the finished M05 components are supplied. Choose:

- Build Button, Card, and ListItem Components

Back to exercises returns to the selector and resets mounted local state.

## Files to implement / permitted modifications

- src/components/AppButton.tsx
- src/components/Card.tsx
- src/components/ListItem.tsx

These are the only files to stage for this exercise. All listed files must be implemented as described; there are no optional infrastructure edits. Files are relative to the project root.

## Read-only supplied resources — do not modify

- src/labs/m05/ReusableComponentsLab.tsx
- src/provided/m05/Prerequisites.tsx
- src/theme/theme.ts
- src/data/marketplace.ts
- assets/images/blue-chair.png
- assets/images/desk-lamp.png
- src/provided/ClassroomFonts.tsx
- App.tsx (root providers)
- src/provided/ExercisePreview.tsx and src/provided/exercises.ts (classroom infrastructure)
- package.json, package-lock.json, app.json (already compatible)

The existing imports/files render before the TODOs are finished. A no-op handler or unstyled component is intentional starter behavior. Keep the supplied preview and data; focus on the tasks below.

## Complete actual starter source

### src/components/AppButton.tsx

```tsx
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '../provided/m05/Prerequisites';

export type AppButtonProps = {
  label: string; onPress: () => void; variant?: 'primary' | 'secondary' | 'danger'; disabled?: boolean;
};
export default function AppButton({ label, onPress, variant = 'primary', disabled = false }: AppButtonProps) {
  // TODO M05.4.1: visual variants, disabled input, pressed feedback and button semantics.
  void variant; void disabled;
  return <Pressable onPress={onPress} style={styles.button}><AppText>{label}</AppText></Pressable>;
}
const styles = StyleSheet.create({
  button: { padding: 8 },
});
```

### src/components/Card.tsx

```tsx
import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { AppText } from '../provided/m05/Prerequisites';

export type CardProps = { image: ImageSourcePropType; title: string; subtitle: string; imageLabel?: string };
export default function Card({ image, title, subtitle, imageLabel }: CardProps) {
  // TODO M05.4.2: outer shadow, inner clipping, flexible image, spacing and text hierarchy.
  return <View style={styles.card}>
    <Image source={image} style={styles.image} accessibilityLabel={imageLabel ?? title} />
    <AppText>{title}</AppText><AppText>{subtitle}</AppText>
  </View>;
}
const styles = StyleSheet.create({
  card: { padding: 8 }, image: { width: '100%', height: 100 },
});
```

### src/components/ListItem.tsx

```tsx
import { Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { AppText, type IconName } from '../provided/m05/Prerequisites';

export type ListItemProps = {
  title: string; subtitle?: string; image?: ImageSourcePropType; icon?: IconName;
  onPress?: () => void; selected?: boolean;
};
export default function ListItem({ title, subtitle, onPress }: ListItemProps) {
  // TODO M05.4.3: optional leading content, flexible multi-line copy, conditional interaction and selection.
  const content = <View style={styles.row}><AppText>{title}</AppText>{subtitle ? <AppText>{subtitle}</AppText> : null}</View>;
  return onPress ? <Pressable onPress={onPress}>{content}</Pressable> : content;
}
const styles = StyleSheet.create({ row: { padding: 8 } });
```

## Numbered implementation tasks and measurable requirements

1. AppButton: preserve label/onPress/variant/disabled API, default primary and false, use theme colors for primary/secondary/danger. Set minHeight 48, padding 16 and radius 8; allow centered wrapping text.
2. AppButton: wire disabled to Pressable, expose role button, label and disabled accessibility state. Use opacity 0.65 while pressed and 0.45 while disabled. Disabled must never invoke its callback.
3. Card: preserve image/title/subtitle/imageLabel API. Use outer radius 16 and platform shadow (iOS offset 0/4, opacity .18, radius 6; Android elevation 4). Add an inner 1 dp border and rounded clipping.
4. Card: image width 100%, aspectRatio 4/3, contain. Use text padding 16/gap 8; title size 20, lineHeight 28 and weight 600; emphasize the price with primary color. Do not fix total card height.
5. ListItem: preserve title, optional subtitle/image/icon/onPress/selected props. Prefer the image over icon when both are given. Use a 56 dp circular image, min row height 72, row padding 16, gap 12 and flexible copy with 4 dp internal gap.
6. ListItem: only render Pressable/button semantics when onPress exists. Add pressed opacity .65 and selected background #e4eff0 with selected accessibility state. Static rows remain noninteractive and text can wrap.
7. Use the read-only lab-4 native adapters while the earlier AppText/Icon labs are unfinished. Keep the provided preview unchanged; confirm callbacks, two cards, the disabled action and the three row configurations.

## Conceptual hints

Do not wrap every row in Pressable. Fixed leading dimensions need flexible text space. The read-only native adapters are deliberately simpler than the earlier exercises; M06 promotes the same public APIs to the completed central typography/icon components.

## Expected visual and functional behavior

A coherent independent integration preview with variants, two cards and three row configurations; all real callbacks produce visible feedback.

## Representative tests and verification checklist

- [ ] Add one increments by 1; Reset counter resets to 0; Disabled action never adds 100.
- [ ] Both local product cards render with flexible width and unclipped shadows.
- [ ] A long row subtitle wraps next to the fixed-size image.
- [ ] An icon row and a text-only static row work without image or subtitle.
- [ ] Row callbacks update visible feedback; static rows have no button role.
- [ ] All static local assets load without internet.
- [ ] Test an available platform and record its window size.
- [ ] Review the difference between this starter's initial TODO behavior and the finished requirements.

## Common mistakes

A disabled visual style without disabling input, fixed overall card height, shadows clipped by overflow, unnecessary button semantics on static rows.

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
git add src/components/AppButton.tsx src/components/Card.tsx src/components/ListItem.tsx
git diff --cached --stat
git diff --cached
git commit -m "Build M05 accessible button card and list item components"
git push -u origin HEAD
```

Do not push to the public course upstream or the private reference repository. No pull request or merging a previous module is required.

## Official references

- https://reactnative.dev/docs/pressable
- https://reactnative.dev/docs/image
- https://reactnative.dev/docs/flexbox
