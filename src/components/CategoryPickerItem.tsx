import { Pressable } from 'react-native';
import AppText from './AppText';
import type { CategoryOptionProps } from './AppModalPicker';
export default function CategoryPickerItem({ item, selected, onPress }: CategoryOptionProps) {
  // TODO M09.2.1: render theme-based category icon/label, responsive cell and visible pressed/selected feedback.
  // TODO M09.2.2: connect onPress, button role, accessible label and selected state.
  void selected; void onPress;
  return <Pressable><AppText>{item.label}</AppText></Pressable>;
}
