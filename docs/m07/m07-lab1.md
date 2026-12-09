# Create Polished Text Inputs

Module/lab: **M07.1**. Branch: **m07**. Estimated completion: **20 minutes**.

## Learning objectives

Build and Style Text Inputs. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Create Polished Text Inputs** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- src/components/AppTextInput.tsx
- src/labs/m07/TextInputLab.tsx

## Read-only supplied resources

- App.tsx
- app.json
- package-lock.json
- package.json
- src/components/AppText.tsx
- src/components/Icon.tsx
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/LabPage.tsx
- src/provided/exercises.ts
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

AppTextInputProps = TextInputProps & { icon?: IconName }. Four local string states: name, email, password and description.

## Complete actual student starter source

### src/components/AppTextInput.tsx

~~~tsx
import { TextInput, View, type TextInputProps } from 'react-native';
import type { IconName } from './Icon';
export type AppTextInputProps = TextInputProps & { icon?: IconName };
export default function AppTextInput({ icon, ...props }: AppTextInputProps) {
  // TODO M07.1.1: render the optional decorative Icon and style a theme-based input container.
  void icon;
  // TODO M07.1.2: preserve native props/style, flexible text, multiline layout and font scaling.
  return <View><TextInput {...props} /></View>;
}
~~~

### src/labs/m07/TextInputLab.tsx

~~~tsx
import { useState } from 'react';
import AppText from '../../components/AppText';
import AppTextInput from '../../components/AppTextInput';
import LabPage from '../../provided/LabPage';
export default function TextInputLab() {
  // TODO M07.1.3: connect the four controlled value/change pairs to the supplied state.
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [description, setDescription] = useState('');
  void setName; void setEmail; void setPassword; void setDescription; void password;
  return <LabPage>
    <AppText variant="title">Polished text inputs</AppText>
    <AppTextInput icon="person-outline" accessibilityLabel="Display name" placeholder="Display name"
      defaultValue="" />
    <AppTextInput icon="mail-outline" accessibilityLabel="Email" placeholder="Email"
      defaultValue="" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
    <AppTextInput icon="lock-closed-outline" accessibilityLabel="Password" placeholder="Mock password"
      defaultValue="" secureTextEntry autoCapitalize="none" autoCorrect={false} />
    <AppTextInput accessibilityLabel="Description" placeholder="Describe the item" multiline
      defaultValue="" />
    <AppText accessibilityLiveRegion="polite">Name: {name || 'Not entered'}. Email: {email || 'Not entered'}.</AppText>
    <AppText>Description length: {description.length}</AppText>
    <AppText>Keyboard configuration helps typing; it does not validate an email address. Use mock values only.</AppText>
  </LabPage>;
}
~~~

## Numbered implementation tasks

1. Render an optional decorative leading Icon and a themed container with at least 52 dp height, horizontal padding 16 and spacing 8.
2. Forward native TextInput props and consumer style. Let input text use the remaining width, retain font scaling and top-align a multiline input with at least 112 dp height.
3. Connect all four supplied state values/change handlers. Preserve email keyboard, disabled autocapitalization/autocorrection and secureTextEntry. Show only name/email and description length in feedback.

TODO identifiers: M07.1.1, M07.1.2, M07.1.3.

## Measurable acceptance criteria and representative scenarios

- Type Alex and alex@example.test: feedback follows each change.
- Enter a mock password: glyphs are masked and its value never appears elsewhere.
- Enter several description lines; check scrolling and enlarged fonts.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

Destructure only wrapper-specific props and compose input styles after the theme defaults. A keyboard type suggests characters; it does not validate data.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

Destructure only wrapper-specific props and compose input styles after the theme defaults. A keyboard type suggests characters; it does not validate data. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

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
git add -- "src/components/AppTextInput.tsx" "src/labs/m07/TextInputLab.tsx"
git diff --cached
git commit -m "Complete M07.1 Create Polished Text Inputs"
git push -u origin m07
~~~

Do not push to upstream. Do not force push or discard other lab work.
