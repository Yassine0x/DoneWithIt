import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { sampleProduct } from '../provided/product';

export default function ImageViewingScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <View style={styles.imageArea}>
        <Image
          source={sampleProduct.image}
          resizeMode="contain"
          accessible
          accessibilityLabel="Full illustration of the blue reading chair"
          style={styles.image}
        />
      </View>
      <Text
        style={[
          styles.caption,
          {
            paddingLeft: insets.left + 16,
            paddingRight: insets.right + 16,
            paddingBottom: insets.bottom + 16,
          },
        ]}>
        Visual controls only. Use Back to exercises above.
      </Text>
      <View
        style={[
          styles.controls,
          { top: insets.top + 16, left: insets.left + 16, right: insets.right + 16 },
        ]}>
        <View style={styles.control}>
          <Text style={styles.controlText}>Close (preview)</Text>
        </View>
        <View style={[styles.control, styles.delete]}>
          <Text style={styles.controlText}>Delete (preview)</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111820' },
  imageArea: { flex: 1, padding: 16 },
  image: { flex: 1, width: '100%' },
  caption: { color: 'white', fontSize: 16, textAlign: 'center', paddingTop: 16 },
  controls: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  control: {
    minHeight: 48,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    backgroundColor: 'rgba(17, 24, 32, 0.75)',
  },
  delete: { borderColor: '#f08a7e' },
  controlText: { color: 'white', fontSize: 16, fontWeight: '600' },
});
