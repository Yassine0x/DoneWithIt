import { Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { sampleProduct } from '../provided/product';

export default function ImageViewingScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <Image source={sampleProduct.image} style={styles.image} resizeMode="contain"
        accessibilityLabel="Full illustration of the blue reading chair" />
      <View style={[styles.controls, { top: insets.top + 16, left: insets.left + 16, right: insets.right + 16 }]}>
        <View style={styles.control}><Text style={styles.label}>Close (preview)</Text></View>
        <View style={styles.control}><Text style={styles.label}>Delete (preview)</Text></View>
      </View>
      <Text style={[styles.caption, { paddingBottom: insets.bottom + 16 }]}>Visual controls only. Use Back to exercises above.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111820' },
  image: { flex: 1, width: '100%' },
  controls: { position: 'absolute', flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  control: { backgroundColor: '#285c70', padding: 12, minHeight: 48, flexShrink: 1 },
  label: { color: 'white', fontWeight: '600' },
  caption: { color: 'white', padding: 16, textAlign: 'center' },
});
