# Implement Modal Pickers

Module/lab: **M07.3**. Branch: **m07**. Estimated completion: **25 minutes**.

## Learning objectives

Handle Modal Selections Clearly. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Implement Modal Pickers** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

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
- src/labs/m07/ModalPickerLab.tsx
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/LabPage.tsx
- src/provided/exercises.ts
- src/provided/m07/PickerTrigger.tsx
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

AppModalPickerProps: value: Category | null, onChange: (item: Category | null) => void, accessibilityLabel: string. Internal visibility is boolean.

## Complete actual student starter source

### src/components/AppModalPicker.tsx

~~~tsx
import { View } from 'react-native';
import AppText from './AppText';
import PickerTrigger from '../provided/m07/PickerTrigger';
import type { Category } from '../data/categories';
export type AppModalPickerProps = {
  value: Category | null; onChange: (item: Category | null) => void; accessibilityLabel: string;
};
export default function AppModalPicker({ value, onChange, accessibilityLabel }: AppModalPickerProps) {
  // TODO M07.3.1: keep modal visibility in local state; open from the supplied trigger.
  // TODO M07.3.2: render native Modal, safe area and typed FlatList options with stable IDs.
  // TODO M07.3.3: select/clear then close; cancel/hardware back must preserve value; expose selected state.
  void onChange;
  return <View style={{ gap: 16 }}>
    <PickerTrigger selectedItem={value} onPress={() => {}} accessibilityLabel={accessibilityLabel} />
    <AppText>Modal choices will appear here after implementation.</AppText>
  </View>;
}
~~~

## Numbered implementation tasks

1. Keep visibility in local component state; open from the read-only PickerTrigger, independent of AppPicker TODOs.
2. Use React Native Modal, SafeAreaView and FlatList<Category>; use category.id keys and selected-state semantics. Keep the list inside a flex container for long content.
3. Select or clear through onChange then close. Add an explicit cancel action and onRequestClose. Both cancel routes leave the controlled category untouched. Reopening must show the current selection.

TODO identifiers: M07.3.1, M07.3.2, M07.3.3.

## Measurable acceptance criteria and representative scenarios

- Select Furniture; trigger label updates and modal closes.
- Reopen: Furniture is selected. Cancel without changing it.
- Reopen and press Android back: closes without clearing. Clear explicitly: placeholder returns.
- Enlarge fonts and verify option scrolling/close control remain usable.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

Closing and committing a value are different actions. Route both cancel controls to the same visibility-only operation.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

Closing and committing a value are different actions. Route both cancel controls to the same visibility-only operation. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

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
git add -- "src/components/AppModalPicker.tsx"
git diff --cached
git commit -m "Complete M07.3 Implement Modal Pickers"
git push -u origin m07
~~~

Do not push to upstream. Do not force push or discard other lab work.
