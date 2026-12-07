# Build Account and Listings Screens

Module/lab: **m06-lab3**. Correct branch: **m06**. Estimated implementation: **35 minutes**.

Exact LearnWorlds activity title: **Build Account and Listings Screens**.
Associated theory: **Refresh and Delete List Items**.

## Objectives

Compose independent retained account/listings screens; implement stable-id immutable deletion, local refresh simulation, recovery and empty state.

## Prerequisites and exact selector entry

M02 TypeScript/JSX and earlier module concepts. No earlier lab completion is required. In M06 the finished M05 components are supplied. Choose:

- Build Account and Listings Screens - Account
- Build Account and Listings Screens - Listings

Back to exercises returns to the selector and resets mounted local state.

## Files to implement / permitted modifications

- src/screens/AccountScreen.tsx
- src/screens/ListingsScreen.tsx

These are the only files to stage for this exercise. All listed files must be implemented as described; there are no optional infrastructure edits. Files are relative to the project root.

## Read-only supplied resources — do not modify

- src/components/AppText.tsx
- src/components/Icon.tsx
- src/components/AppButton.tsx
- src/components/Card.tsx
- src/components/ListItem.tsx
- src/data/marketplace.ts
- src/theme/theme.ts
- src/provided/ClassroomFonts.tsx
- App.tsx (root providers)
- src/provided/ExercisePreview.tsx and src/provided/exercises.ts (classroom infrastructure)
- package.json, package-lock.json, app.json (already compatible)

The existing imports/files render before the TODOs are finished. A no-op handler or unstyled component is intentional starter behavior. Keep the supplied preview and data; focus on the tasks below.

## Complete actual starter source

### src/screens/AccountScreen.tsx

```tsx
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AccountScreen() {
  // TODO M06.3a: compose the supplied M05 components into a clearly labelled account preview.
  return <ScrollView contentContainerStyle={styles.screen}>
    <Text>Account preview</Text>
    <View><Text>TODO: profile and three static menu rows.</Text></View>
  </ScrollView>;
}
const styles = StyleSheet.create({ screen: { padding: 24, gap: 16 } });
```

### src/screens/ListingsScreen.tsx

```tsx
import { useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import { initialListings, type Listing } from '../data/marketplace';

export default function ListingsScreen() {
  // TODO M06.3b.1: replace these constants with local state.
  const listings: Listing[] = [...initialListings];
  const refreshing = false;
  const feedback = 'Local preview only.';
  // PROVIDED timer lifecycle: keep cleanup and the re-entry guard.
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);
  function deleteListing(id: string) { /* TODO M06.3b.2: immutable deletion by id. */ void id; }
  function refreshListings() {
    if (timer.current !== null) return;
    // TODO M06.3b.3: begin refreshing.
    timer.current = setTimeout(() => {
      // TODO M06.3b.3: restore sample data, end refreshing, update feedback.
      timer.current = null;
    }, 800);
  }
  return <View style={styles.screen}>
    <AppText variant="title">Marketplace listings</AppText>
    <AppText accessibilityLiveRegion="polite">{listings.length} listings. {feedback}</AppText>
    <AppButton label={refreshing ? 'Restoring sample data...' : 'Restore sample data'} onPress={refreshListings} disabled={refreshing} variant="secondary" />
    {/* TODO M06.3b.4: replace static mapping with FlatList, separators, empty state and pull-to-refresh. */}
    <ScrollView contentContainerStyle={styles.content}>
      {listings.map(item => <View key={item.id} style={styles.entry}>
        <Card image={item.image} title={item.title} subtitle={item.price} />
        <AppButton label={'Delete ' + item.title} variant="danger" onPress={() => deleteListing(item.id)} />
      </View>)}
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 }, content: { flexGrow: 1, gap: 16 }, entry: { gap: 8 },
});
```

## Numbered implementation tasks and measurable requirements

1. AccountScreen: use AppText title Account preview and ListItem for Demo Learner, learner@example.test and person-outline. This is fictitious data.
2. Add static My Listings/pricetag-outline, My Messages/mail-outline and Log Out/log-out-outline rows, each subtitle Preview only. Do not pass onPress, implement navigation or authentication. Add the explanatory caption.
3. Use account screen padding 24/gap 16. Put menu rows in a 1 dp bordered group of radius 16 with 1 dp separators in the theme border color.
4. ListingsScreen: replace the listings/refreshing/feedback constants with useState, initializing a fresh copy of the three supplied listings, false and Local preview only.
5. Delete by stable id using a functional immutable update. Show Deleted listing-ID locally. Keep a visible labelled Delete button for each card; delete only this local preview state.
6. Preserve the provided timer ref, unmount cleanup and re-entry guard. Refresh immediately sets refreshing true, waits exactly 800 ms, restores a new copy of initialListings, resets refreshing false and shows Sample listings restored. No network request.
7. Replace the mapping ScrollView with FlatList<Listing>. Use id keys, Card rows, a 16 dp separator, refreshing/onRefresh, flexGrow 1 content and an appropriate empty component.
8. Keep the Restore sample data button, disabled while refreshing. It invokes the same simulation so an empty list is recoverable without a gesture. Use No listings. Pull to refresh or use Restore sample data. as the empty text.
9. Open the Account and Listings preview entries independently; neither screen imports the other or depends on the earlier M06 lab files.

## Conceptual hints

Data state belongs to ListingsScreen. Use filter without changing initialListings. Keep the supplied cleanup even though no network exists. Gesture deletion is intentionally not required; the visible Delete controls teach the data update directly.

## Expected visual and functional behavior

A clearly labelled static account preview and a separate recoverable local marketplace list with three product cards.

## Representative tests and verification checklist

- [ ] Account rows are clear static previews, not buttons.
- [ ] Delete all three listings, including the final item; the empty message appears.
- [ ] Restore sample data recovers exactly three listings after 800 ms.
- [ ] Pull down at the top restores deleted rows; refreshing returns to false.
- [ ] Repeated refresh requests do not create concurrent timers.
- [ ] Leave the preview during a refresh and reopen: no stale update/error, initial data restored.
- [ ] Long text and narrow/wide windows remain scrollable.
- [ ] All static local assets load without internet.
- [ ] Test an available platform and record its window size.
- [ ] Review the difference between this starter's initial TODO behavior and the finished requirements.

## Common mistakes

splice/mutating the source dataset, index-based deletion, forgetting to end refreshing, a timer after unmount, a fake functional logout row.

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
git add src/screens/AccountScreen.tsx src/screens/ListingsScreen.tsx
git diff --cached --stat
git diff --cached
git commit -m "Build M06 account preview and recoverable local listings"
git push -u origin HEAD
```

Do not push to the public course upstream or the private reference repository. No pull request or merging a previous module is required.

## Official references

- https://reactnative.dev/docs/flatlist
- https://reactnative.dev/docs/refreshcontrol
- https://react.dev/learn/updating-arrays-in-state
- https://react.dev/reference/react/useEffect
