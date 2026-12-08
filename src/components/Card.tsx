import { Image, Platform, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { AppText } from '../provided/m05/Prerequisites';
import { theme } from '../theme/theme';

export type CardProps = { image: ImageSourcePropType; title: string; subtitle: string; imageLabel?: string };
export default function Card({ image, title, subtitle, imageLabel }: CardProps) {
  return <View style={styles.card}>
    <View style={styles.clip}>
      <Image source={image} style={styles.image} resizeMode='contain' accessibilityLabel={imageLabel ?? title} />
      <View style={styles.copy}>
        <AppText style={styles.title}>{title}</AppText>
        <AppText style={styles.subtitle}>{subtitle}</AppText>
      </View>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radii.card,
    backgroundColor: theme.colors.surface,
    ...Platform.select({
      ios: {
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 6,
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  clip: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    overflow: 'hidden',
  },
  // Image adds the file's own size by default; clear that height so aspectRatio decides it.
  image: { width: '100%', height: undefined, aspectRatio: 4 / 3, resizeMode: 'contain', backgroundColor: theme.colors.background },
  copy: { padding: 16, gap: 8 },
  title: { fontSize: 20, lineHeight: 28, fontWeight: '600' },
  subtitle: { color: theme.colors.primary, fontWeight: '600' },
});
