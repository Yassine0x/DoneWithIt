import type { ComponentProps } from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export type IconProps = {
  name: IconName; size?: number; color?: string; backgroundColor?: string; accessibilityLabel?: string;
};
export default function Icon({ name, size = 40, color = '#ffffff', backgroundColor = '#285c70', accessibilityLabel }: IconProps) {
  // TODO M05.3.1: circular container, typed glyph, foreground and background colors, accessibility.
  void name; void color; void backgroundColor;
  return <View style={{ width: size, height: size }}><Text>{accessibilityLabel ?? 'Icon TODO'}</Text></View>;
}
