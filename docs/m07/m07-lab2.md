# Build Custom Pickers

Module/lab: **M07.2**. Branch: **m07**. Estimated completion: **20 minutes**.

## Learning objectives

Use Switch and Picker Components. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Build Custom Pickers** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- src/components/AppPicker.tsx
- src/labs/m07/PickerLab.tsx

## Read-only supplied resources

- App.tsx
- app.json
- package-lock.json
- package.json
- src/components/AppButton.tsx
- src/components/AppText.tsx
- src/components/Icon.tsx
- src/data/categories.ts
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/LabPage.tsx
- src/provided/exercises.ts
- src/provided/m07/InlineChoices.tsx
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

Category = { id: string; label: string; icon: IconName }. AppPickerProps: selectedItem: Category | null, onPress, placeholder?, icon?, accessibilityLabel.

## Complete actual student starter source

### src/components/AppPicker.tsx

~~~tsx
import { Pressable } from 'react-native';
import AppText from './AppText';
import type { IconName } from './Icon';
import type { Category } from '../data/categories';
export type AppPickerProps = {
  selectedItem: Category | null; onPress: () => void; placeholder?: string; icon?: IconName; accessibilityLabel: string;
};
export default function AppPicker({ selectedItem, onPress, placeholder = 'Choose a category', icon, accessibilityLabel }: AppPickerProps) {
  // TODO M07.2.1: show the controlled selected label or placeholder and optional leading Icon.
  // TODO M07.2.2: connect onPress, accessibility value/hint and visible pressed feedback.
  void selectedItem; void onPress; void icon;
  return <Pressable accessibilityLabel={accessibilityLabel}><AppText>{placeholder}</AppText></Pressable>;
}
~~~

### src/labs/m07/PickerLab.tsx

~~~tsx
import { useState } from 'react';
import { Switch } from 'react-native';
import AppText from '../../components/AppText';
import AppPicker from '../../components/AppPicker';
import type { Category } from '../../data/categories';
import InlineChoices from '../../provided/m07/InlineChoices';
import LabPage from '../../provided/LabPage';
export default function PickerLab() {
  const [category, setCategory] = useState<Category | null>(null);
  const [visible, setVisible] = useState(false);
  const [available, setAvailable] = useState(false);
  // TODO M07.2.3: connect Switch value and onValueChange to available state.
  void setAvailable;
  return <LabPage>
    <AppText variant="title">Category and availability</AppText>
    <AppText>Available for collection: {available ? 'Yes' : 'No'}</AppText>
    <Switch accessibilityLabel="Available for collection" value={false} />
    <AppPicker accessibilityLabel="Listing category" icon="grid-outline" selectedItem={category} onPress={() => setVisible(true)} />
    {visible ? <InlineChoices onSelect={item => { setCategory(item); setVisible(false); }} onCancel={() => setVisible(false)} /> : null}
    <AppText accessibilityLiveRegion="polite">Selected category: {category?.label ?? 'None'}</AppText>
  </LabPage>;
}
~~~

## Numbered implementation tasks

1. Render the selected category label or placeholder safely when null; render the optional decorative icon.
2. Connect the trigger callback and expose a labelled button, selection text and pressed feedback with a touch-friendly minimum height.
3. Connect the native Switch to available state. Keep category in the parent and use the read-only inline choices for selection, clear and cancel. Do not implement a modal here.

TODO identifiers: M07.2.1, M07.2.2, M07.2.3.

## Measurable acceptance criteria and representative scenarios

- Initial state: no category and availability off.
- Toggle availability twice; displayed Yes/No follows.
- Open inline choices, choose Books, reopen and clear, then cancel: previous selection survives cancel.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

The trigger requests an action. Its parent owns category state, and the prepared inline chooser supplies values.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

The trigger requests an action. Its parent owns category state, and the prepared inline chooser supplies values. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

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
git add -- "src/components/AppPicker.tsx" "src/labs/m07/PickerLab.tsx"
git diff --cached
git commit -m "Complete M07.2 Build Custom Pickers"
git push -u origin m07
~~~

Do not push to upstream. Do not force push or discard other lab work.
