# Apply Visual Styles

Module/lab: **m05-lab1**. Correct branch: **m05**. Estimated implementation: **20 minutes**.

Exact LearnWorlds activity title: **Apply Visual Styles**.
Associated theory: **Use Borders, Shadows, Spacing, and Margins**.

## Objectives

Distinguish border, clipping, decoration, internal padding, external margin, gaps and platform shadows.

## Prerequisites and exact selector entry

M02 TypeScript/JSX and earlier module concepts. No earlier lab completion is required. In M06 the finished M05 components are supplied. Choose:

- Apply Visual Styles

Back to exercises returns to the selector and resets mounted local state.

## Files to implement / permitted modifications

- src/labs/m05/VisualStylesLab.tsx

These are the only files to stage for this exercise. All listed files must be implemented as described; there are no optional infrastructure edits. Files are relative to the project root.

## Read-only supplied resources — do not modify

- src/provided/product.ts
- assets/images/blue-chair.png
- src/theme/theme.ts
- src/provided/ClassroomFonts.tsx
- App.tsx (root providers)
- src/provided/ExercisePreview.tsx and src/provided/exercises.ts (classroom infrastructure)
- package.json, package-lock.json, app.json (already compatible)

The existing imports/files render before the TODOs are finished. A no-op handler or unstyled component is intentional starter behavior. Keep the supplied preview and data; focus on the tasks below.

## Complete actual starter source

### src/labs/m05/VisualStylesLab.tsx

```tsx
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

export default function VisualStylesLab() {
  return <ScrollView contentContainerStyle={styles.screen}>
    <Text style={styles.heading}>A second chapter for good things</Text>
    <View style={styles.shadow}>
      <View style={styles.clip}>
        <Image source={sampleProduct.image} style={styles.image} resizeMode="contain" accessibilityLabel="Blue reading chair" />
        <View style={styles.copy}>
          <Text style={styles.title}>{sampleProduct.name}</Text>
          <Text>{sampleProduct.price}</Text><Text>{sampleProduct.description}</Text>
        </View>
      </View>
    </View>
    <Text>Compare the outer margin, inner padding and the image clipping boundary.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { padding: 16, gap: 16 },
  heading: { fontSize: 22, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '600' },
  image: { width: '100%', height: 200, backgroundColor: '#efe8dc' },
  // TODO M05.1.1: outer margin 8, rounded background and platform-appropriate shadow.
  shadow: {},
  // TODO M05.1.2: border 1, radius 16 and clipping without clipping the outer shadow.
  clip: {},
  // TODO M05.1.3: inner padding 16 and content gap 8.
  copy: {},
});
```

## Numbered implementation tasks and measurable requirements

1. In styles.shadow, use margin 8 dp, radius 16 dp and a white background. Keep this outer layer unclipped.
2. Apply an iOS shadow with black color, offset {width: 0, height: 4}, opacity 0.18 and radius 6. On Android use elevation 4; provide an empty default fallback through Platform.select.
3. In styles.clip, add a 1 dp #c4cbd0 border, radius 16 and overflow hidden. The image must clip to this inner boundary without clipping the outer shadow.
4. In styles.copy, set padding 16 dp and gap 8 dp. Preserve the supplied 200 dp image, outer screen padding 16 and screen gap 16.
5. Compare margin outside the product with padding around its text. Explain why elevation can also affect stacking, and why the shadow need not be pixel-identical on iOS/Android.

## Conceptual hints

Use two nested Views: decoration outside, clipping inside. Add overflow only to the inner layer. Platform selection is configuration, not a claim that the shadow APIs are equivalent.

## Expected visual and functional behavior

One clearly separated white, bordered, rounded chair presentation; consistent spacing; a subtle available-platform shadow.

## Representative tests and verification checklist

- [ ] The cream image is clipped at the top rounded corners.
- [ ] Text stays 16 dp inside its surface; siblings keep 8 dp gaps.
- [ ] The outer shadow is not cut off by inner overflow.
- [ ] Narrow/wide windows scroll and retain readable copy.
- [ ] All static local assets load without internet.
- [ ] Test an available platform and record its window size.
- [ ] Review the difference between this starter's initial TODO behavior and the finished requirements.

## Common mistakes

Clipping the shadow owner, padding used in place of external margin, assuming elevation and shadowRadius have identical rendering.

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
git add src/labs/m05/VisualStylesLab.tsx
git diff --cached --stat
git diff --cached
git commit -m "Complete M05 visual style boundaries and spacing"
git push -u origin HEAD
```

Do not push to the public course upstream or the private reference repository. No pull request or merging a previous module is required.

## Official references

- https://reactnative.dev/docs/shadow-props
- https://reactnative.dev/docs/view-style-props
