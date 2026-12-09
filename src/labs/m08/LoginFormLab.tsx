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
