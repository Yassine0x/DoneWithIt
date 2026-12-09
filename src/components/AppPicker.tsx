import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import type { Category } from '../data/categories';
import { theme } from '../theme/theme';
export type AppPickerProps = {
  selectedItem: Category | null; onPress: () => void; placeholder?: string; icon?: IconName; accessibilityLabel: string;
};
export default function AppPicker({ selectedItem, onPress, placeholder = 'Choose a category', icon, accessibilityLabel }: AppPickerProps) {
  return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel}
    accessibilityValue={{ text: selectedItem?.label ?? placeholder }} accessibilityHint="Opens category choices"
    style={({ pressed }) => [styles.trigger, pressed && styles.pressed]}>
    {icon ? <Icon name={icon} size={32} /> : null}
    <View style={styles.copy}><AppText>{selectedItem?.label ?? placeholder}</AppText></View>
    <Icon name="chevron-down" size={24} backgroundColor={theme.colors.primary} />
  </Pressable>;
}
const styles = StyleSheet.create({
  trigger: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 8, padding: 16,
    backgroundColor: theme.colors.surface, borderRadius: 8, borderWidth: 1, borderColor: theme.colors.border },
  copy: { flex: 1, minWidth: 0 }, pressed: { opacity: 0.65 },
});
