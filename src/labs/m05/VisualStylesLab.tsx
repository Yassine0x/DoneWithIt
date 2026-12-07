import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

export default function VisualStylesLab() {
  return <ScrollView contentContainerStyle={styles.screen}>
    <Text style={styles.heading}>A second chapter for good things</Text>
    <View style={styles.shadow}>
      <View style={styles.clip}>
        <Image source={sampleProduct.image} style={styles.image} resizeMode="contain" accessibilityLabel="Blue reading chair" />
        <View style={styles.copy}>
          <Text style={styles.title}>{sampleProduct.name}</Text>
          <Text>{sampleProduct.price}</Text><Text>{sampleProduct.description}</Text>
        </View>
      </View>
    </View>
    <Text>Compare the outer margin, inner padding and the image clipping boundary.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { padding: 16, gap: 16 },
  heading: { fontSize: 22, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '600' },
  image: { width: '100%', height: 200, backgroundColor: '#efe8dc' },
  // TODO M05.1.1: outer margin 8, rounded background and platform-appropriate shadow.
  shadow: {},
  // TODO M05.1.2: border 1, radius 16 and clipping without clipping the outer shadow.
  clip: {},
  // TODO M05.1.3: inner padding 16 and content gap 8.
  copy: {},
});
