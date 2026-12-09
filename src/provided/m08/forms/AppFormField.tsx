import { View } from 'react-native';
import { useFormikContext } from 'formik';
import AppTextInput, { type AppTextInputProps } from '../../../components/AppTextInput';
import ErrorMessage from './ErrorMessage';
// This classroom library deliberately supports flat string fields only.
export type AppFormFieldProps = Omit<AppTextInputProps, 'value' | 'defaultValue' | 'onChangeText' | 'onBlur'> & { name: string };
export default function AppFormField({ name, ...props }: AppFormFieldProps) {
  const { values, handleChange, handleBlur, errors, touched } = useFormikContext<Record<string, string>>();
  const error = errors[name];
  return <View style={{ gap: 4 }}>
    <AppTextInput {...props} value={values[name] ?? ''} onChangeText={handleChange(name)} onBlur={handleBlur(name)} />
    <ErrorMessage error={typeof error === 'string' ? error : undefined} visible={Boolean(touched[name])} />
  </View>;
}
