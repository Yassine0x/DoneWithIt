import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppTextInput, { type AppTextInputProps } from '../AppTextInput';
import ErrorMessage from './ErrorMessage';
import { theme } from '../../theme/theme';
export type AppFormFieldProps = Omit<AppTextInputProps, 'value' | 'defaultValue' | 'onChangeText' | 'onBlur'> & { name: string };
export default function AppFormField({ name, ...props }: AppFormFieldProps) {
  const { values, handleChange, handleBlur, errors, touched } = useFormikContext<Record<string, string>>();
  const error = errors[name];
  return <View style={styles.field}>
    <AppTextInput {...props} value={values[name] ?? ''} onChangeText={handleChange(name)} onBlur={handleBlur(name)} />
    <ErrorMessage error={typeof error === 'string' ? error : undefined} visible={Boolean(touched[name])} />
  </View>;
}
const styles = StyleSheet.create({ field: { gap: theme.spacing.xs } });
