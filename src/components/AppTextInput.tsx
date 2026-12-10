import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';

export type AppTextInputProps = TextInputProps & { icon?: IconName };

export default function AppTextInput({
  icon, style, multiline, placeholderTextColor = theme.colors.muted, ...props
}: AppTextInputProps) {
  return (
    <View style={[styles.container, multiline && styles.containerMultiline]}>
      {icon ? (
        <Icon name={icon} size={32} color={theme.colors.muted} backgroundColor="transparent" />
      ) : null}
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor={placeholderTextColor}
        style={[styles.input, multiline && styles.inputMultiline, style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.small,
    backgroundColor: theme.colors.surface,
  },
  containerMultiline: { minHeight: 112, alignItems: 'flex-start' },
  input: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.text,
    paddingVertical: 12,
  },
  inputMultiline: { alignSelf: 'stretch', textAlignVertical: 'top' },
});
