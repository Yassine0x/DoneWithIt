import { Pressable } from 'react-native';
import AppText from './AppText';
import type { IconName } from './Icon';
import type { Category } from '../data/categories';
export type AppPickerProps = {
  selectedItem: Category | null; onPress: () => void; placeholder?: string; icon?: IconName; accessibilityLabel: string;
};
export default function AppPicker({ selectedItem, onPress, placeholder = 'Choose a category', icon, accessibilityLabel }: AppPickerProps) {
  // TODO M07.2.1: show the controlled selected label or placeholder and optional leading Icon.
  // TODO M07.2.2: connect onPress, accessibility value/hint and visible pressed feedback.
  void selectedItem; void onPress; void icon;
  return <Pressable accessibilityLabel={accessibilityLabel}><AppText>{placeholder}</AppText></Pressable>;
}
