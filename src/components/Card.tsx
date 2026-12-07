import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { AppText } from '../provided/m05/Prerequisites';

export type CardProps = { image: ImageSourcePropType; title: string; subtitle: string; imageLabel?: string };
export default function Card({ image, title, subtitle, imageLabel }: CardProps) {
  // TODO M05.4.2: outer shadow, inner clipping, flexible image, spacing and text hierarchy.
  return <View style={styles.card}>
    <Image source={image} style={styles.image} accessibilityLabel={imageLabel ?? title} />
    <AppText>{title}</AppText><AppText>{subtitle}</AppText>
  </View>;
}
const styles = StyleSheet.create({
  card: { padding: 8 }, image: { width: '100%', height: 100 },
});
