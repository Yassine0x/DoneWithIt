# Build the Form Component Library

Module/lab: **M08.3**. Branch: **m08**. Estimated completion: **30 minutes**.

## Learning objectives

Create Reusable Form Components. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Build the Form Component Library** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- src/components/forms/AppForm.tsx
- src/components/forms/ErrorMessage.tsx
- src/components/forms/AppFormField.tsx
- src/components/forms/SubmitButton.tsx

## Read-only supplied resources

- App.tsx
- app.json
- package-lock.json
- package.json
- src/components/AppButton.tsx
- src/components/AppText.tsx
- src/components/AppTextInput.tsx
- src/components/Icon.tsx
- src/labs/m08/FormComponentsLab.tsx
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/LabPage.tsx
- src/provided/exercises.ts
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

AppFormProps<Values extends object> selects initialValues/onSubmit/validationSchema/children from FormikConfig<Values>. AppFormFieldProps omits externally controlled native props and adds name: string. ErrorMessageProps: error?: string, visible?: boolean. SubmitButton: label: string.

## Complete actual student starter source

### src/components/forms/AppForm.tsx

~~~tsx
import { View } from 'react-native';
import type { FormikConfig } from 'formik';
export type AppFormProps<Values extends object> = Pick<FormikConfig<Values>, 'initialValues' | 'onSubmit' | 'validationSchema' | 'children'>;
export default function AppForm<Values extends object>({ children }: AppFormProps<Values>) {
  // TODO M08.3.1: configure and render the typed Formik provider with the supplied props.
  return <View style={{ gap: 16 }}>{typeof children === 'function' ? null : children}</View>;
}
~~~

### src/components/forms/ErrorMessage.tsx

~~~tsx
export type ErrorMessageProps = { error?: string; visible?: boolean };
export default function ErrorMessage({ error, visible }: ErrorMessageProps) {
  // TODO M08.3.2: render readable prefixed AppText only when visible and error is present.
  void error; void visible;
  return null;
}
~~~

### src/components/forms/AppFormField.tsx

~~~tsx
import AppTextInput, { type AppTextInputProps } from '../AppTextInput';
export type AppFormFieldProps = Omit<AppTextInputProps, 'value' | 'defaultValue' | 'onChangeText' | 'onBlur'> & { name: string };
export default function AppFormField({ name, ...props }: AppFormFieldProps) {
  // TODO M08.3.3: read flat string values/change/blur/errors/touched through useFormikContext.
  // TODO M08.3.4: connect the input and render the matching ErrorMessage; do not duplicate state.
  void name;
  return <AppTextInput {...props} />;
}
~~~

### src/components/forms/SubmitButton.tsx

~~~tsx
import AppButton from '../AppButton';
export default function SubmitButton({ label }: { label: string }) {
  // TODO M08.3.5: obtain handleSubmit/isSubmitting through context; adapt native onPress and block repeats.
  return <AppButton label={label} onPress={() => {}} />;
}
~~~

## Numbered implementation tasks

1. AppForm: render a typed Formik provider forwarding the supplied configuration and children.
2. ErrorMessage: render prefixed readable AppText only when visible and a string error exists; announce changes politely.
3. AppFormField: useFormikContext for flat string values, change/blur callbacks, touched and errors. No duplicate local input state.
4. Forward useful native props to AppTextInput and show the matching ErrorMessage.
5. SubmitButton: obtain handleSubmit/isSubmitting through context, adapt onPress, disable repeated submissions and show progress text. Use only inside AppForm.

TODO identifiers: M08.3.1, M08.3.2, M08.3.3, M08.3.4, M08.3.5.

## Measurable acceptance criteria and representative scenarios

- Supplied preview renders two reusable fields. Initially no errors.
- Blur and submit invalid mock values; each matching field displays its own error.
- Valid values show an email-only local confirmation. Confirm the button derives disabled state from Formik.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

This is a small library for flat string fields, not arbitrary nested values. Let Formik remain the single owner of values. Formik accepts a render function or one element child; accommodate multiple fields inside that boundary.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

This is a small library for flat string fields, not arbitrary nested values. Let Formik remain the single owner of values. Formik accepts a render function or one element child; accommodate multiple fields inside that boundary. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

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
git add -- "src/components/forms/AppForm.tsx" "src/components/forms/ErrorMessage.tsx" "src/components/forms/AppFormField.tsx" "src/components/forms/SubmitButton.tsx"
git diff --cached
git commit -m "Complete M08.3 Build the Form Component Library"
git push -u origin m08
~~~

Do not push to upstream. Do not force push or discard other lab work.
