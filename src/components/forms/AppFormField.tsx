import AppTextInput, { type AppTextInputProps } from '../AppTextInput';
export type AppFormFieldProps = Omit<AppTextInputProps, 'value' | 'defaultValue' | 'onChangeText' | 'onBlur'> & { name: string };
export default function AppFormField({ name, ...props }: AppFormFieldProps) {
  // TODO M08.3.3: read flat string values/change/blur/errors/touched through useFormikContext.
  // TODO M08.3.4: connect the input and render the matching ErrorMessage; do not duplicate state.
  void name;
  return <AppTextInput {...props} />;
}
