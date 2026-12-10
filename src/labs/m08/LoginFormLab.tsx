import { useState } from 'react';
import { Formik } from 'formik';
import AppText from '../../components/AppText';
import AppTextInput from '../../components/AppTextInput';
import AppButton from '../../components/AppButton';
import LabPage from '../../provided/LabPage';
export type LoginValues = { email: string; password: string };
const initialValues: LoginValues = { email: '', password: '' };
export default function LoginFormLab() {
  const [feedback, setFeedback] = useState('Starter: fields render, but Formik is not connected.');
  return <LabPage>
    <AppText variant="title">Local login form</AppText>
    <Formik<LoginValues>
      initialValues={initialValues}
      onSubmit={(values, { setFieldValue, setSubmitting }) => {
        const email = values.email.trim() || 'demo@example.test';
        setFeedback('Local login submitted for ' + email + '. No authentication performed.');
        void setFieldValue('password', '', false);
        setSubmitting(false);
      }}>
      {({ values, handleChange, handleBlur, handleSubmit, isSubmitting }) => <>
        <AppTextInput accessibilityLabel="Email" placeholder="Email" icon="mail-outline"
          keyboardType="email-address" autoCapitalize="none" autoCorrect={false}
          value={values.email} onChangeText={handleChange('email')} onBlur={handleBlur('email')} />
        <AppTextInput accessibilityLabel="Password" placeholder="Mock password" icon="lock-closed-outline"
          secureTextEntry autoCapitalize="none" autoCorrect={false}
          value={values.password} onChangeText={handleChange('password')} onBlur={handleBlur('password')} />
        <AppButton label="Submit local login" onPress={() => handleSubmit()} disabled={isSubmitting} />
      </>}
    </Formik>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
  </LabPage>;
}
