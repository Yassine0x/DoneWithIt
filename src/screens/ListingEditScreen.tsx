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
