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
