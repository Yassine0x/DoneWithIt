import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { AppText, Icon, type IconName } from '../provided/m05/Prerequisites';
import { theme } from '../theme/theme';

export type ListItemProps = {
  title: string; subtitle?: string; image?: ImageSourcePropType; icon?: IconName;
  onPress?: () => void; selected?: boolean;
};
export default function ListItem({ title, subtitle, image, icon, onPress, selected = false }: ListItemProps) {
  let leading = null;
  if (image) {
    leading = <Image source={image} style={styles.image} resizeMode="cover" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />;
  } else if (icon) {
    leading = <View style={styles.iconSlot}><Icon name={icon} /></View>;
  }

  const content = <>
    {leading}
    <View style={styles.copy}>
      <AppText style={styles.title}>{title}</AppText>
      {subtitle ? <AppText style={styles.subtitle}>{subtitle}</AppText> : null}
    </View>
  </>;

  if (!onPress) {
    return <View style={[styles.row, selected && styles.selected]}>{content}</View>;
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [styles.row, selected && styles.selected, pressed && styles.pressed]}>
      {content}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 72,
    padding: 16,
    gap: 12,
    backgroundColor: theme.colors.surface,
  },
  image: { width: 56, height: 56, borderRadius: 28 },
  iconSlot: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, gap: 4 },
  title: { fontWeight: '600' },
  subtitle: { color: theme.colors.muted },
  selected: { backgroundColor: theme.colors.selected },
  pressed: { opacity: 0.65 },
});
