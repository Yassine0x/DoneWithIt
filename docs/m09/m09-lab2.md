# Create CategoryPickerItem

Module/lab: **M09.2**. Branch: **m09**. Estimated completion: **20 minutes**.

## Learning objectives

Design Flexible Input Architecture. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Create CategoryPickerItem** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- src/components/CategoryPickerItem.tsx
- src/components/AppModalPicker.tsx

## Read-only supplied resources

- App.tsx
- app.json
- package-lock.json
- package.json
- src/components/AppButton.tsx
- src/components/AppText.tsx
- src/components/Icon.tsx
- src/components/ListItem.tsx
- src/data/categories.ts
- src/labs/m09/CategoryPickerLab.tsx
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/LabPage.tsx
- src/provided/exercises.ts
- src/provided/m07/PickerTrigger.tsx
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

CategoryOptionProps = { item: Category; selected: boolean; onPress: () => void }. AppModalPicker adds renderOption?: (props: CategoryOptionProps) => ReactNode and numColumns?: 1 | 2 | 3. All previous props remain compatible.

## Complete actual student starter source

### src/components/CategoryPickerItem.tsx

~~~tsx
import { Pressable } from 'react-native';
import AppText from './AppText';
import type { CategoryOptionProps } from './AppModalPicker';
export default function CategoryPickerItem({ item, selected, onPress }: CategoryOptionProps) {
  // TODO M09.2.1: render theme-based category icon/label, responsive cell and visible pressed/selected feedback.
  // TODO M09.2.2: connect onPress, button role, accessible label and selected state.
  void selected; void onPress;
  return <Pressable><AppText>{item.label}</AppText></Pressable>;
}
~~~

### src/components/AppModalPicker.tsx

~~~tsx
import { useState, type ReactNode } from 'react';
import { FlatList, Modal, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from './AppButton';
import ListItem from './ListItem';
import PickerTrigger from '../provided/m07/PickerTrigger';
import { categories, type Category } from '../data/categories';
import { theme } from '../theme/theme';
export type CategoryOptionProps = { item: Category; selected: boolean; onPress: () => void };
export type AppModalPickerProps = {
  renderOption?: (props: CategoryOptionProps) => ReactNode; numColumns?: 1 | 2 | 3;
  value: Category | null; onChange: (item: Category | null) => void; accessibilityLabel: string;
};
export default function AppModalPicker({ value, onChange, accessibilityLabel, renderOption, numColumns = 1 }: AppModalPickerProps) {
  // TODO M09.2.3: use renderOption when supplied; preserve the default ListItem renderer.
  // TODO M09.2.4: pass numColumns to FlatList and remount on column-count changes using a key.
  void renderOption; void numColumns;
  const [visible, setVisible] = useState(false);
  function choose(item: Category | null) { onChange(item); setVisible(false); }
  return <>
    <PickerTrigger selectedItem={value} onPress={() => setVisible(true)} accessibilityLabel={accessibilityLabel} />
    <Modal visible={visible} animationType="slide" onRequestClose={() => setVisible(false)}>
      <SafeAreaView style={styles.modal} accessibilityViewIsModal>
        <AppButton label="Cancel category selection" variant="secondary" onPress={() => setVisible(false)} />
        <FlatList<Category> data={categories} keyExtractor={item => item.id} extraData={value?.id}
          renderItem={({ item }) => <ListItem title={item.label} icon={item.icon} selected={item.id === value?.id} onPress={() => choose(item)} />} />
        <AppButton label="Clear category" variant="secondary" onPress={() => choose(null)} />
      </SafeAreaView>
    </Modal>
  </>;
}
const styles = StyleSheet.create({
  modal: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.md, gap: theme.spacing.md },
});
~~~

## Numbered implementation tasks

1. Build CategoryPickerItem using theme, decorative category Icon, wrapping label, flex cell and visible pressed/selected styling.
2. Connect the supplied callback and accessible button label/selected state.
3. Extend the existing modal option rendering with the typed renderOption callback. Keep the original ListItem fallback when absent; reuse the same choose/visibility state.
4. Pass numColumns to FlatList and use the column count as its key to remount when changed. Supplied preview uses two columns below 600 logical points and three above. Avoid physical pixel widths.

TODO identifiers: M09.2.1, M09.2.2, M09.2.3, M09.2.4.

## Measurable acceptance criteria and representative scenarios

- Default picker still opens a single-column list and selects/closes.
- Custom picker shows responsive icon cells, selects/closes and reopens with selected state.
- Cancel and hardware back preserve current selection. Resize/rotate across 600 points while open: no FlatList column-change exception.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

Pass a small render contract to the custom component. Keep the modal, commit and close logic in one place.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

Pass a small render contract to the custom component. Keep the modal, commit and close logic in one place. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

## Technical verification

~~~powershell
node --version
npm ci
npx expo lint
npx tsc --noEmit
npx expo-doctor
npx expo export --platform android
npx expo start
~~~

Use mock data. See the module verification document for inherited diagnostics and checks actually executed.

## Exact Git staging, commit and push instructions

First follow [the fork transition guide](../STUDENT_WORKFLOW_M06_M09.md). Confirm origin points to your own fork. Stage only this lab editable files:

~~~powershell
git status --short
git add -- "src/components/CategoryPickerItem.tsx" "src/components/AppModalPicker.tsx"
git diff --cached
git commit -m "Complete M09.2 Create CategoryPickerItem"
git push -u origin m09
~~~

Do not push to upstream. Do not force push or discard other lab work.
