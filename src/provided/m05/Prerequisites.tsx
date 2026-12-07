// Read-only, deliberately small lab-4 adapters. They are NOT the AppText/Icon exercise corrections.
// They provide native body text and a simple glyph while the editable earlier labs are unfinished.
// M06 uses the completed central components instead of these classroom-only adapters.
import type { ComponentProps } from 'react';
import { Text, View, type TextProps } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { theme } from '../../theme/theme';

export function AppText({ style, ...props }: TextProps) {
  return <Text {...props} style={[{ color: theme.colors.text, fontSize: 16 }, style]} />;
}
export type IconName = ComponentProps<typeof Ionicons>['name'];
export function Icon({ name }: { name: IconName }) {
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants">
      <Ionicons name={name} size={28} color={theme.colors.primary} />
    </View>
  );
}
