# Implement FlatList

Module/lab: **m06-lab1**. Correct branch: **m06**. Estimated implementation: **20 minutes**.

Exact LearnWorlds activity title: **Implement FlatList**.
Associated theory: **Render Data With FlatList**.

## Objectives

Render typed data using a virtualized list, stable identifiers and an empty component without nested same-direction scrolling.

## Prerequisites and exact selector entry

M02 TypeScript/JSX and earlier module concepts. No earlier lab completion is required. In M06 the finished M05 components are supplied. Choose:

- Implement FlatList

Back to exercises returns to the selector and resets mounted local state.

## Files to implement / permitted modifications

- src/labs/m06/FlatListLab.tsx

These are the only files to stage for this exercise. All listed files must be implemented as described; there are no optional infrastructure edits. Files are relative to the project root.

## Read-only supplied resources — do not modify

- src/components/ListItem.tsx
- src/components/AppText.tsx
- src/components/AppButton.tsx
- src/data/marketplace.ts
- src/provided/ClassroomFonts.tsx
- App.tsx (root providers)
- src/provided/ExercisePreview.tsx and src/provided/exercises.ts (classroom infrastructure)
- package.json, package-lock.json, app.json (already compatible)

The existing imports/files render before the TODOs are finished. A no-op handler or unstyled component is intentional starter behavior. Keep the supplied preview and data; focus on the tasks below.

## Complete actual starter source

### src/labs/m06/FlatListLab.tsx

```tsx
import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '../../components/AppText';
import AppButton from '../../components/AppButton';
import ListItem from '../../components/ListItem';
import { messages } from '../../data/marketplace';
import { useState } from 'react';

export default function FlatListLab() {
  const [showEmpty, setShowEmpty] = useState(false); // Supplied empty-state test fixture.
  const data = showEmpty ? [] : messages;
  return <View style={styles.screen}>
    <AppButton label={showEmpty ? 'Show messages' : 'Show empty sample'} variant="secondary" onPress={() => setShowEmpty(current => !current)} />
    {/* TODO M06.1: replace this static excerpt with a typed FlatList of all data. */}
    <ScrollView contentContainerStyle={styles.content}>
      {data.slice(0, 3).map(item => <ListItem key={item.id} title={item.title} subtitle={item.subtitle} image={item.image} />)}
      <AppText>TODO: connect all sixteen messages and an empty component.</AppText>
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 16 }, content: { gap: 8, flexGrow: 1 },
});
```

## Numbered implementation tasks and measurable requirements

1. Replace the static three-item ScrollView excerpt with FlatList<Message>, importing Message from the supplied data file.
2. Connect data to the existing showEmpty fixture: all sixteen messages normally, an empty array in empty mode.
3. Render the supplied ListItem using each message title/subtitle/image. Implement keyExtractor with item.id, never a render-time index.
4. Add ListEmptyComponent with No messages in this sample. Keep the show-empty/show-messages test button.
5. Preserve screen padding 16 and gap 16; use an 8 dp content gap and flexGrow 1 for the list content. Do not wrap FlatList in a vertical ScrollView.

## Conceptual hints

The fixture state is supplied; the exercise is connecting FlatList. A virtualized window differs from rendering every child in ScrollView, but FlatList is not universally faster for all list sizes.

## Expected visual and functional behavior

A scrollable sixteen-message list with stable ids and a repeatable empty-state fixture.

## Representative tests and verification checklist

- [ ] Scroll from Collection enquiry 01 to Collection enquiry 16.
- [ ] Toggle Show empty sample and verify the empty label.
- [ ] Toggle Show messages and restore all rows.
- [ ] No VirtualizedLists nesting warning occurs.
- [ ] All static local assets load without internet.
- [ ] Test an available platform and record its window size.
- [ ] Review the difference between this starter's initial TODO behavior and the finished requirements.

## Common mistakes

Array-index keys for mutable data, retaining the outer ScrollView, rendering only the three-item excerpt.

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
git add src/labs/m06/FlatListLab.tsx
git diff --cached --stat
git diff --cached
git commit -m "Implement M06 typed FlatList and empty sample"
git push -u origin HEAD
```

Do not push to the public course upstream or the private reference repository. No pull request or merging a previous module is required.

## Official references

- https://reactnative.dev/docs/flatlist
- https://reactnative.dev/docs/virtualizedlist
