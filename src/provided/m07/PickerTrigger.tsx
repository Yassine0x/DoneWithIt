import AppButton from '../../components/AppButton';
import type { Category } from '../../data/categories';
// Narrow supplied modal trigger: deliberately not the AppPicker implementation.
export type PickerTriggerProps = { selectedItem: Category | null; onPress: () => void; accessibilityLabel: string };
export default function PickerTrigger({ selectedItem, onPress, accessibilityLabel }: PickerTriggerProps) {
  return <AppButton label={accessibilityLabel + ': ' + (selectedItem?.label ?? 'Choose a category')} onPress={onPress} />;
}
