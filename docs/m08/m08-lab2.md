# Implement Validation Rules

Module/lab: **M08.2**. Branch: **m08**. Estimated completion: **20 minutes**.

## Learning objectives

Validate Form Data With Yup. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Implement Validation Rules** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- src/labs/m08/ValidationLab.tsx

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
- src/provided/m08/ErrorText.tsx
- src/theme/theme.ts
- src/theme/typography.ts

## Props and data contract

LoginValues: email/password strings. Yup schema aligns with these two flat Formik keys; errors are optional strings.

## Complete actual student starter source

### src/labs/m08/ValidationLab.tsx

~~~tsx
import { useState } from 'react';
import { Formik } from 'formik';
import AppText from '../../components/AppText';
import AppTextInput from '../../components/AppTextInput';
import AppButton from '../../components/AppButton';
import LabPage from '../../provided/LabPage';
export type LoginValues = { email: string; password: string };

// TODO M08.2.1: build a Yup schema: required valid email; required password with minimum eight characters.

export default function ValidationLab() {
  const [feedback, setFeedback] = useState('Mock values only. No authentication or network request.');
  return <LabPage>
    <AppText variant="title">Local login form</AppText>
    <Formik<LoginValues> initialValues={{ email: '', password: '' }} /* TODO M08.2.2: connect validationSchema. */
      onSubmit={(values, helpers) => {
        setFeedback('Local login submitted for ' + (values.email || 'a demo email') + '. No authentication performed.');
        void helpers.setFieldValue('password', '', false);
        helpers.setSubmitting(false);
      }}>
      {({ values, handleChange, handleBlur, handleSubmit, isSubmitting }) => <>
        <AppTextInput accessibilityLabel="Email" placeholder="Email" icon="mail-outline"
          value={values.email} onChangeText={handleChange('email')} onBlur={handleBlur('email')}
          keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
        {/* TODO M08.2.3: show email error only when touched using supplied ErrorText. */}
        <AppTextInput accessibilityLabel="Password" placeholder="Mock password" icon="lock-closed-outline"
          value={values.password} onChangeText={handleChange('password')} onBlur={handleBlur('password')}
          secureTextEntry autoCapitalize="none" autoCorrect={false} />
        {/* TODO M08.2.4: show password error only when touched using supplied ErrorText. */}
        <AppButton label="Submit local login" disabled={isSubmitting} onPress={() => handleSubmit()} />
      </>}
    </Formik>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}
~~~

## Numbered implementation tasks

1. Define loginSchema with Yup: required email using email() and required password using min(8). Supply meaningful field-specific messages.
2. Connect validationSchema to the already finished Formik wiring.
3. Display email errors through the supplied ErrorText only when touched.email is true.
4. Display password errors only when touched.password is true. Invalid submissions must never reach the success callback; valid mock inputs should. Frontend validation improves feedback and is not a security boundary.

TODO identifiers: M08.2.1, M08.2.2, M08.2.3, M08.2.4.

## Measurable acceptance criteria and representative scenarios

- Initial render: no error messages.
- Blur empty email: required error. Enter invalid address: email format error.
- Submit short password: password error and no success. Submit valid address with eight-character password: local success.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

Formik touches fields during submit and also after blur. Keep rendering conditions separate from the schema.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

Formik touches fields during submit and also after blur. Keep rendering conditions separate from the schema. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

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
git add -- "src/labs/m08/ValidationLab.tsx"
git diff --cached
git commit -m "Complete M08.2 Implement Validation Rules"
git push -u origin m08
~~~

Do not push to upstream. Do not force push or discard other lab work.
