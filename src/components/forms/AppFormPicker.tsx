import { View } from 'react-native';
import AppModalPicker from '../AppModalPicker';
export type AppFormPickerProps = { name: string; accessibilityLabel: string };
export default function AppFormPicker({ name, accessibilityLabel }: AppFormPickerProps) {
  // TODO M08.4.1: connect category ID, setFieldValue, setFieldTouched and the matching readable error through Formik.
  void name;
  return <View><AppModalPicker value={null} onChange={() => {}} accessibilityLabel={accessibilityLabel} /></View>;
}
