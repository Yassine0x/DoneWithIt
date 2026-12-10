import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import type { Category } from '../data/categories';
import { theme } from '../theme/theme';
export type AppPickerProps = {
  selectedItem: Category | null; onPress: () => void; placeholder?: string; icon?: IconName; accessibilityLabel: string;
};
export default function AppPicker({ selectedItem, onPress, placeholder = 'Choose a category', icon, accessibilityLabel }: AppPickerProps) {
  // TODO M07.2.1: show the controlled selected label or placeholder and optional leading Icon.
  // TODO M07.2.2: connect onPress, accessibility value/hint and visible pressed feedback.
  const label = selectedItem ? selectedItem.label : placeholder;
  const leadingIcon = selectedItem ? selectedItem.icon : icon;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: label }}
      accessibilityHint="Opens the category choices"
      style={({ pressed }) => [styles.trigger, pressed && styles.pressed]}>
      {leadingIcon ? (
        <Icon name={leadingIcon} size={32} color={theme.colors.muted} backgroundColor="transparent" />
      ) : null}
      <AppText style={[styles.label, !selectedItem && styles.placeholder]}>{label}</AppText>
      <Icon name="chevron-down" size={32} color={theme.colors.muted} backgroundColor="transparent" />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
  },
  label: { flex: 1 },
  placeholder: { color: theme.colors.muted },
  pressed: { opacity: 0.65 },
});
