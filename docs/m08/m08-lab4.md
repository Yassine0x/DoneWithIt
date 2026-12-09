# Create the Edit Listing Screen

Module/lab: **M08.4**. Branch: **m08**. Estimated completion: **30 minutes**.

## Learning objectives

Organize Forms for Future Changes. Implement the precise behavior below using TypeScript and the existing marketplace theme.

## Prerequisites and independent preview

Use Node.js 24 LTS and npm. Run npm ci before class. No previous lab completion is required. Choose **Create the Edit Listing Screen** in the classroom selector. Back to exercises unmounts the screen and reopening resets temporary state.

## Exact student-editable files

- src/components/forms/AppFormPicker.tsx
- src/screens/ListingEditScreen.tsx
- src/utils/parsePrice.ts

## Read-only supplied resources

- App.tsx
- app.json
- package-lock.json
- package.json
- src/components/AppButton.tsx
- src/components/AppModalPicker.tsx
- src/components/AppText.tsx
- src/components/AppTextInput.tsx
- src/components/Icon.tsx
- src/components/ListItem.tsx
- src/data/categories.ts
- src/provided/ClassroomFonts.tsx
- src/provided/ExercisePreview.tsx
- src/provided/LabPage.tsx
- src/provided/exercises.ts
- src/provided/m07/PickerTrigger.tsx
- src/provided/m08/ErrorText.tsx
- src/provided/m08/forms/AppForm.tsx
- src/provided/m08/forms/AppFormField.tsx
- src/provided/m08/forms/ErrorMessage.tsx
- src/provided/m08/forms/SubmitButton.tsx
- src/provided/m08/listingContract.ts
- src/theme/theme.ts
- src/theme/typography.ts

The completed library in src/provided/m08/forms is intentionally supplied for this integration lab. AppFormPicker and the listing schema/screen are this lab objectives; leave the M08.3 TODO files alone.

## Props and data contract

ListingValues = { title: string; price: string; categoryId: string; description: string }. Category ID is a flat string; parsePrice returns number | null.

## Complete actual student starter source

### src/components/forms/AppFormPicker.tsx

~~~tsx
import { View } from 'react-native';
import AppModalPicker from '../AppModalPicker';
export type AppFormPickerProps = { name: string; accessibilityLabel: string };
export default function AppFormPicker({ name, accessibilityLabel }: AppFormPickerProps) {
  // TODO M08.4.1: connect category ID, setFieldValue, setFieldTouched and the matching readable error through Formik.
  void name;
  return <View><AppModalPicker value={null} onChange={() => {}} accessibilityLabel={accessibilityLabel} /></View>;
}
~~~

### src/screens/ListingEditScreen.tsx

~~~tsx
import { useState } from 'react';
import AppText from '../components/AppText';
import AppForm from '../provided/m08/forms/AppForm';
import AppFormField from '../provided/m08/forms/AppFormField';
import SubmitButton from '../provided/m08/forms/SubmitButton';
import AppFormPicker from '../components/forms/AppFormPicker';
import LabPage from '../provided/LabPage';
import { emptyListing, type ListingValues } from '../provided/m08/listingContract';
// TODO M08.4.2: create Yup listingSchema using the documented title, price, category and description rules.
export default function ListingEditScreen() {
  const [feedback] = useState('Starter: validation and local confirmation are not implemented.');
  return <LabPage>
    <AppText variant="title">Edit a mock listing</AppText>
    <AppText>Price: EUR 0.01–10000, dot decimal separator, at most two decimals. Description: optional, at most 500 characters.</AppText>
    <AppForm<ListingValues> initialValues={emptyListing}
      // TODO M08.4.3: connect validationSchema, reject invalid price and show a local confirmation.
      onSubmit={(_values, helpers) => { helpers.setSubmitting(false); }}>
      <AppFormField name="title" accessibilityLabel="Listing title" placeholder="Title" />
      {/* TODO M08.4.4: add price (decimal-pad), category and multiline description fields using the supplied components. */}
      <AppFormPicker name="categoryId" accessibilityLabel="Listing category" />
      <SubmitButton label="Preview listing locally" />
    </AppForm>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}
~~~

### src/utils/parsePrice.ts

~~~tsx
export function parsePrice(text: string): number | null {
  // TODO M08.4.5: trim and validate the whole decimal string, convert safely, require finite EUR 0.01–10000.
  // Accept a dot and at most two fractional digits. Reject commas, exponents and partial numeric strings.
  void text;
  return null;
}
~~~

## Numbered implementation tasks

1. AppFormPicker: derive category by stable ID from context, update the string ID and touched state when selected/cleared, and render its matching error. Use the finished native modal picker.
2. Build a Yup schema: trimmed title required, 3–80 characters; price required and accepted by parsePrice; categoryId required and oneOf known IDs; optional trimmed description at most 500 characters.
3. Connect schema and a local success callback. Recheck parsePrice before formatting a finite amount. Release submitting state. No publication, persistence or network request.
4. Add price with decimal-pad and a multiline description using the supplied completed form library; preserve the category field. Use the keyboard-aware supplied page.
5. Implement parsePrice: validate the entire trimmed decimal string, allow a dot with at most two fractional digits, convert with Number, require Number.isFinite and the inclusive 0.01–10000 range. Return null for every invalid value.

TODO identifiers: M08.4.1, M08.4.2, M08.4.3, M08.4.4, M08.4.5.

## Measurable acceptance criteria and representative scenarios

- Submit empty: required title/price/category errors.
- Reject prices 0, -1, 10000.01, Infinity, NaN, 12abc, 1e3, 12,50 and 1.234. Accept 0.01, 12.50 and 10000.
- Reject title length 2 or 81 and description length 501; accept title 3/80 and description 500.
- Choose a category then clear: required category error on submit. A non-listed ID must fail schema validation.
- Fill all valid values on a narrow display with keyboard open: local success, no upload.

All numbered tasks must work without changing read-only resources. Starter no-op behavior is intentional; the starter must compile before implementation.

## Conceptual hints

A native numeric keyboard still produces strings and is not a validator. Check the whole string before Number conversion; never use permissive parseFloat.

## Expected visual and interaction behavior

Retain the cream background, blue primary colour, themed text and local assets. Controls remain readable at narrow widths and enlarged fonts. Completed behavior must follow each scenario above. No network request or remote state is involved.

## Accessibility verification

Check meaningful input/button labels, selected or disabled state where applicable, visible touch feedback and minimum 48 dp targets. Keep font scaling and errors understandable through text. Decorative icons must not add focus stops. Test keyboard interaction; for modals test cancel, Android back and selected state after reopening. Verify with a screen reader on your available platform; compilation does not prove accessibility.

## Common mistakes

A native numeric keyboard still produces strings and is not a validator. Check the whole string before Number conversion; never use permissive parseFloat. Never log credentials, replace stable IDs with array indices, nest a vertical FlatList in a vertical ScrollView, or edit the registry to hide a broken exercise.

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
git add -- "src/components/forms/AppFormPicker.tsx" "src/screens/ListingEditScreen.tsx" "src/utils/parsePrice.ts"
git diff --cached
git commit -m "Complete M08.4 Create the Edit Listing Screen"
git push -u origin m08
~~~

Do not push to upstream. Do not force push or discard other lab work.
