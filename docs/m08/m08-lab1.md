# Create the Login Form

Module/lab: **M08.1**. Branch: **m08**. Estimated completion: **20 minutes**.

## Learning objectives

Build Forms With Formik. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Create the Login Form** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- src/labs/m08/LoginFormLab.tsx

## Read-only supplied resources

- App.tsx
- app.json
- package-lock.json
- package.json
- src/components/AppButton.tsx
- src/components/AppText.tsx
- src/components/AppTextInput.tsx
- src/components/Icon.tsx
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/LabPage.tsx
- src/provided/exercises.ts
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

LoginValues = { email: string; password: string }. Formik<LoginValues> owns both inputs.

## Complete actual student starter source

### src/labs/m08/LoginFormLab.tsx

~~~tsx
import { useState } from 'react';
import AppText from '../../components/AppText';
import AppTextInput from '../../components/AppTextInput';
import AppButton from '../../components/AppButton';
import LabPage from '../../provided/LabPage';
export type LoginValues = { email: string; password: string };
export default function LoginFormLab() {
  const [feedback] = useState('Starter: fields render, but Formik is not connected.');
  // TODO M08.1.1: wrap these fields in Formik<LoginValues> with typed empty initialValues.
  // TODO M08.1.2: connect value, handleChange and handleBlur for both fields.
  // TODO M08.1.3: adapt handleSubmit to AppButton; show local email-only confirmation, clear password safely.
  return <LabPage>
    <AppText variant="title">Local login form</AppText>
    <AppTextInput accessibilityLabel="Email" placeholder="Email" icon="mail-outline"
      keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
    <AppTextInput accessibilityLabel="Password" placeholder="Mock password" icon="lock-closed-outline"
      secureTextEntry autoCapitalize="none" autoCorrect={false} />
    <AppButton label="Submit local login" onPress={() => {}} />
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}
~~~

## Numbered implementation tasks

1. Wrap the supplied inputs in typed Formik with empty initialValues. Do not add Yup validation in this lab.
2. Connect email/password value, handleChange(field) and handleBlur(field). Preserve all native email/security props.
3. Adapt handleSubmit to the button callback, show an email-only in-app local confirmation, clear the mock password after submission and release isSubmitting. Never authenticate, log, transmit or persist credentials.

TODO identifiers: M08.1.1, M08.1.2, M08.1.3.

## Measurable acceptance criteria and representative scenarios

- Type demo@example.test and a mock password; both inputs retain changes.
- Submit: local confirmation contains email, never password.
- Blank form may submit in this introductory lab; validation belongs to M08.2.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

React Native inputs use onChangeText. handleChange(field) returns the callback for that named field; the button needs a zero-argument wrapper.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

React Native inputs use onChangeText. handleChange(field) returns the callback for that named field; the button needs a zero-argument wrapper. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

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
git add -- "src/labs/m08/LoginFormLab.tsx"
git diff --cached
git commit -m "Complete M08.1 Create the Login Form"
git push -u origin m08
~~~

Do not push to upstream. Do not force push or discard other lab work.
