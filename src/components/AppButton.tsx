import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '../provided/m05/Prerequisites';
import { theme } from '../theme/theme';

export type AppButtonProps = {
  label: string; onPress: () => void; variant?: 'primary' | 'secondary' | 'danger'; disabled?: boolean;
};
export default function AppButton({ label, onPress, variant = 'primary', disabled = false }: AppButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <AppText style={styles.label}>{label}</AppText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: { minHeight: 48, padding: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: theme.colors.primary },
  secondary: { backgroundColor: theme.colors.secondary },
  danger: { backgroundColor: theme.colors.danger },
  pressed: { opacity: 0.65 },
  disabled: { opacity: 0.45 },
  label: { color: theme.colors.onPrimary, fontWeight: '600', textAlign: 'center' },
});
