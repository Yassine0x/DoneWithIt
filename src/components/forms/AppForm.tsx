import { View } from 'react-native';
import type { FormikConfig } from 'formik';
export type AppFormProps<Values extends object> = Pick<FormikConfig<Values>, 'initialValues' | 'onSubmit' | 'validationSchema' | 'children'>;
export default function AppForm<Values extends object>({ children }: AppFormProps<Values>) {
  // TODO M08.3.1: configure and render the typed Formik provider with the supplied props.
  return <View style={{ gap: 16 }}>{typeof children === 'function' ? null : children}</View>;
}
