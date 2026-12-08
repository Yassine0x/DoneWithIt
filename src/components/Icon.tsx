import type { ComponentProps } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export type IconProps = {
  name: IconName; size?: number; color?: string; backgroundColor?: string; accessibilityLabel?: string;
};
export default function Icon({ name, size = 40, color = '#ffffff', backgroundColor = '#285c70', accessibilityLabel }: IconProps) {
  const accessibility = accessibilityLabel
    ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel }
    : { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };
  return (
    <View
      {...accessibility}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Ionicons
        name={name}
        size={size * 0.55}
        color={color}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
    </View>
  );
}
