import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';

export type ListItemProps = {
  title: string; subtitle?: string; image?: ImageSourcePropType; icon?: IconName;
  onPress?: () => void; selected?: boolean;
};
export default function ListItem({ title, subtitle, image, icon, onPress, selected = false }: ListItemProps) {
  const content = (
    <View style={[styles.row, selected && styles.selected]}>
      {image ? <Image source={image} style={styles.image} resizeMode="cover" accessible={false} /> :
        icon ? <Icon name={icon} /> : null}
      <View style={styles.copy}>
        <AppText style={styles.title}>{title}</AppText>
        {subtitle ? <AppText style={styles.subtitle}>{subtitle}</AppText> : null}
      </View>
    </View>
  );
  return onPress ? (
    <Pressable onPress={onPress} accessibilityRole="button"
      accessibilityLabel={subtitle ? title + '. ' + subtitle : title} accessibilityState={{ selected }}
      style={({ pressed }) => pressed && styles.pressed}>
      {content}
    </Pressable>
  ) : content;
}
const styles = StyleSheet.create({
  row: { minHeight: 72, flexDirection: 'row', alignItems: 'center', padding: theme.spacing.md, gap: 12, backgroundColor: theme.colors.surface },
  image: { width: 56, height: 56, borderRadius: 28 },
  copy: { flex: 1, gap: theme.spacing.xs },
  title: { fontWeight: '600' }, subtitle: { color: theme.colors.muted },
  selected: { backgroundColor: theme.colors.selected }, pressed: { opacity: 0.65 },
});
