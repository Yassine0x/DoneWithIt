import { useState } from 'react';
import * as Yup from 'yup';
import AppForm from '../../components/forms/AppForm';
import AppFormField from '../../components/forms/AppFormField';
import SubmitButton from '../../components/forms/SubmitButton';
import AppText from '../../components/AppText';
import LabPage from '../../provided/LabPage';
type ContactValues = { email: string; password: string };
const schema = Yup.object({
  email: Yup.string().email('Enter a valid email.').required('Email is required.'),
  password: Yup.string().min(8, 'Use at least eight characters.').required('Password is required.'),
});
export default function FormComponentsLab() {
  const [feedback, setFeedback] = useState('Use mock credentials. Nothing is sent or saved.');
  return <LabPage>
    <AppText variant="title">Reusable form components</AppText>
    <AppForm<ContactValues> initialValues={{ email: '', password: '' }} validationSchema={schema}
      onSubmit={(values, helpers) => {
        setFeedback('Local form accepted for ' + values.email + '.');
        void helpers.setFieldValue('password', '', false);
        helpers.setSubmitting(false);
      }}>
      <AppFormField name="email" accessibilityLabel="Email" placeholder="Email" keyboardType="email-address"
        autoCapitalize="none" autoCorrect={false} icon="mail-outline" />
      <AppFormField name="password" accessibilityLabel="Password" placeholder="Mock password"
        secureTextEntry autoCapitalize="none" autoCorrect={false} icon="lock-closed-outline" />
      <SubmitButton label="Submit reusable form" />
    </AppForm>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}
