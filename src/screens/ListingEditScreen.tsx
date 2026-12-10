import { useState } from 'react';
import * as Yup from 'yup';
import AppText from '../components/AppText';
import AppForm from '../provided/m08/forms/AppForm';
import AppFormField from '../provided/m08/forms/AppFormField';
import SubmitButton from '../provided/m08/forms/SubmitButton';
import AppFormPicker from '../components/forms/AppFormPicker';
import LabPage from '../provided/LabPage';
import { categories } from '../data/categories';
import { categoryIds, emptyListing, type ListingValues } from '../provided/m08/listingContract';
import { parsePrice } from '../utils/parsePrice';
// TODO M08.4.2: create Yup listingSchema using the documented title, price, category and description rules.
// Values stay strings: the schema checks them without transforming price into a number.
const listingSchema = Yup.object({
  title: Yup.string().trim().required('Enter a title.')
    .min(3, 'Use at least 3 characters.').max(80, 'Use at most 80 characters.'),
  price: Yup.string().required('Enter a price.')
    .test('valid-price', 'Enter a valid price (EUR 0.01–10000, e.g. 12.50).', value => parsePrice(value ?? '') !== null),
  categoryId: Yup.string().required('Choose a category.').oneOf(categoryIds, 'Choose a category.'),
  description: Yup.string().trim().max(500, 'Use at most 500 characters.'),
});
export default function ListingEditScreen() {
  const [feedback, setFeedback] = useState('Fill in the listing. Nothing is uploaded, saved or published.');
  return <LabPage>
    <AppText variant="title">Edit a mock listing</AppText>
    <AppText>Price: EUR 0.01–10000, dot decimal separator, at most two decimals. Description: optional, at most 500 characters.</AppText>
    <AppForm<ListingValues> initialValues={emptyListing} validationSchema={listingSchema}
      // TODO M08.4.3: connect validationSchema, reject invalid price and show a local confirmation.
      onSubmit={(values, helpers) => {
        try {
          // Recheck at the boundary: a valid field does not guarantee a usable number.
          const price = parsePrice(values.price);
          if (price === null || !Number.isFinite(price)) {
            setFeedback('Local preview not created: enter a price from EUR 0.01 to 10000.');
            return;
          }
          const category = categories.find(item => item.id === values.categoryId)?.label ?? values.categoryId;
          setFeedback('Local preview ready: "' + values.title.trim() + '" in ' + category + ' for EUR '
            + price.toFixed(2) + '. Nothing was uploaded or published.');
        } finally {
          helpers.setSubmitting(false);
        }
      }}>
      <AppFormField name="title" accessibilityLabel="Listing title" placeholder="Vintage desk lamp" />
      {/* TODO M08.4.4: add price (decimal-pad), category and multiline description fields using the supplied components. */}
      <AppFormField name="price" accessibilityLabel="Price in euros" placeholder="0.00 EUR"
        keyboardType="decimal-pad" />
      <AppFormPicker name="categoryId" accessibilityLabel="Category (required)" />
      <AppFormField name="description" accessibilityLabel="Listing description"
        placeholder="Describe condition, dimensions, and collection details" multiline numberOfLines={5} />
      <SubmitButton label="Preview listing locally" />
    </AppForm>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}
