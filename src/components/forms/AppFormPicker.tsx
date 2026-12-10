import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppModalPicker from '../AppModalPicker';
import ErrorText from '../../provided/m08/ErrorText';
import { categories } from '../../data/categories';
import { theme } from '../../theme/theme';
export type AppFormPickerProps = { name: string; accessibilityLabel: string };
export default function AppFormPicker({ name, accessibilityLabel }: AppFormPickerProps) {
  // TODO M08.4.1: connect category ID, setFieldValue, setFieldTouched and the matching readable error through Formik.
  const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<Record<string, string>>();
  // Formik stores only the stable ID; the picker needs the matching category object (or null) to show its label.
  const selected = categories.find(item => item.id === values[name]) ?? null;
  const error = errors[name];
  return <View style={styles.field}>
    <AppModalPicker value={selected} accessibilityLabel={accessibilityLabel}
      // Called only for a selection or an explicit clear; opening and cancelling never reach this callback.
      onChange={item => {
        void setFieldValue(name, item?.id ?? '');
        void setFieldTouched(name, true, false);
      }} />
    <ErrorText error={typeof error === 'string' ? error : undefined} visible={Boolean(touched[name])} />
  </View>;
}
const styles = StyleSheet.create({ field: { gap: theme.spacing.xs } });
