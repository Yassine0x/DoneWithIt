# Build Interactive List Features

Module/lab: **m06-lab2**. Correct branch: **m06**. Estimated implementation: **25 minutes**.

Exact LearnWorlds activity title: **Build Interactive List Features**.
Associated theory: **Add Separators, Selections, and Swipe Actions**.

## Objectives

Add stable-id selection, separators, extraData and maintained swipe actions with an equivalent accessible visible action.

## Prerequisites and exact selector entry

M02 TypeScript/JSX and earlier module concepts. No earlier lab completion is required. In M06 the finished M05 components are supplied. Choose:

- Build Interactive List Features

Back to exercises returns to the selector and resets mounted local state.

## Files to implement / permitted modifications

- src/labs/m06/InteractiveListLab.tsx

These are the only files to stage for this exercise. All listed files must be implemented as described; there are no optional infrastructure edits. Files are relative to the project root.

## Read-only supplied resources — do not modify

- App.tsx
- src/components/ListItem.tsx
- src/components/AppButton.tsx
- src/components/AppText.tsx
- src/data/marketplace.ts
- src/provided/ClassroomFonts.tsx
- App.tsx (root providers)
- src/provided/ExercisePreview.tsx and src/provided/exercises.ts (classroom infrastructure)
- package.json, package-lock.json, app.json (already compatible)

The existing imports/files render before the TODOs are finished. A no-op handler or unstyled component is intentional starter behavior. Keep the supplied preview and data; focus on the tasks below.

## Complete actual starter source

### src/labs/m06/InteractiveListLab.tsx

```tsx
import { FlatList, StyleSheet, View } from 'react-native';
import AppText from '../../components/AppText';
import AppButton from '../../components/AppButton';
import ListItem from '../../components/ListItem';
import { messages, type Message } from '../../data/marketplace';

type MessageRowProps = { item: Message; selected: boolean; onSelect: () => void; onMarkRead: () => void };
function MessageRow({ item, selected, onSelect, onMarkRead }: MessageRowProps) {
  // TODO M06.2.3: wrap the ListItem in ReanimatedSwipeable; reveal a 112 dp Mark read action.
  return <View>
    <ListItem title={item.title} subtitle={item.subtitle} image={item.image} selected={selected} onPress={onSelect} />
    {/* Keep this real, labelled alternative to the swipe action. */}
    <AppButton label={'Mark read: ' + item.title} variant="secondary" onPress={onMarkRead} />
  </View>;
}
export default function InteractiveListLab() {
  // TODO M06.2.1: selected stable id and feedback must be local state.
  const selectedId: string | null = null;
  const feedback = 'No message marked read.';
  function selectMessage(id: string) { /* TODO: select this id. */ void id; }
  function markRead(id: string) { /* TODO: update feedback without deleting data. */ void id; }
  return <View style={styles.screen}>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
    <FlatList<Message> data={messages} keyExtractor={item => item.id}
      renderItem={({ item }) => <MessageRow item={item} selected={item.id === selectedId}
        onSelect={() => selectMessage(item.id)} onMarkRead={() => markRead(item.id)} />}
      // TODO M06.2.2: add extraData and an 8 dp ItemSeparatorComponent.
    />
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  // TODO M06.2.2: separator style.
});
```

## Numbered implementation tasks and measurable requirements

1. Replace selectedId and feedback constants with local state. Pressing a row selects its stable id and displays ListItem selected styling/semantics.
2. Pass selectedId as FlatList extraData. Add ItemSeparatorComponent with an 8 dp high View.
3. Inside the supplied MessageRow, wrap ListItem in ReanimatedSwipeable imported from react-native-gesture-handler/ReanimatedSwipeable. Use a local SwipeableMethods ref, overshootRight false and rightThreshold 40.
4. Provide renderRightActions with a 112 dp wide container, vertically centered and with 8 dp left padding. Its real Mark read button uses the same callback as the always-visible alternative. Track local actionOpen using onSwipeableOpen/onSwipeableClose. Hide the action subtree while closed with accessibilityElementsHidden and importantForAccessibility; expose it while open. Mount the gesture button only when actionOpen is true; keep the fixed-width panel so swipe measurements remain stable.
5. Implement mark-read feedback as Marked message-XX as read locally. Do not delete, reorder or modify the dataset. Close that row after the action through its ref.
6. Keep the visible Mark read: Collection enquiry XX button. Verify both the left-swipe route and this non-gesture route work repeatedly.

## Conceptual hints

Swipeable is an interaction wrapper, not the data state owner. GestureHandlerRootView is already supplied around SafeAreaProvider. Reanimated/Worklets setup is installed and auto-configured by the preserved Expo preset; do not add another root or obsolete Swipeable import.

## Expected visual and functional behavior

A useful local inbox demonstration with one selected row, visible feedback and two equivalent mark-read affordances.

## Representative tests and verification checklist

- [ ] Select two different rows; only the latest has selected state.
- [ ] Swipe a row left and press Mark read; the row closes and feedback changes.
- [ ] Use its visible alternative and observe the same result.
- [ ] Sixteen messages remain after repeated actions.
- [ ] Separators remain 8 dp and vertical scrolling still works.
- [ ] All static local assets load without internet.
- [ ] Test an available platform and record its window size.
- [ ] Review the difference between this starter's initial TODO behavior and the finished requirements.

## Common mistakes

Using deprecated legacy Swipeable, no root wrapper, mutating data to mark read, gesture-only functionality, omitting extraData for external row state.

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
git add src/labs/m06/InteractiveListLab.tsx
git diff --cached --stat
git diff --cached
git commit -m "Implement M06 selection separators and accessible swipe actions"
git push -u origin HEAD
```

Do not push to the public course upstream or the private reference repository. No pull request or merging a previous module is required.

## Official references

- https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/
- https://docs.expo.dev/versions/v58.0.0/sdk/reanimated/
- https://reactnative.dev/docs/flatlist
