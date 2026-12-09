import { TextInput, View, type TextInputProps } from 'react-native';
import type { IconName } from './Icon';
export type AppTextInputProps = TextInputProps & { icon?: IconName };
export default function AppTextInput({ icon, ...props }: AppTextInputProps) {
  // TODO M07.1.1: render the optional decorative Icon and style a theme-based input container.
  void icon;
  // TODO M07.1.2: preserve native props/style, flexible text, multiline layout and font scaling.
  return <View><TextInput {...props} /></View>;
}
