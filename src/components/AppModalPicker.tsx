import { View } from 'react-native';
import AppText from './AppText';
import PickerTrigger from '../provided/m07/PickerTrigger';
import type { Category } from '../data/categories';
export type AppModalPickerProps = {
  value: Category | null; onChange: (item: Category | null) => void; accessibilityLabel: string;
};
export default function AppModalPicker({ value, onChange, accessibilityLabel }: AppModalPickerProps) {
  // TODO M07.3.1: keep modal visibility in local state; open from the supplied trigger.
  // TODO M07.3.2: render native Modal, safe area and typed FlatList options with stable IDs.
  // TODO M07.3.3: select/clear then close; cancel/hardware back must preserve value; expose selected state.
  void onChange;
  return <View style={{ gap: 16 }}>
    <PickerTrigger selectedItem={value} onPress={() => {}} accessibilityLabel={accessibilityLabel} />
    <AppText>Modal choices will appear here after implementation.</AppText>
  </View>;
}
