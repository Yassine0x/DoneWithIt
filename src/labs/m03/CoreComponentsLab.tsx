import { Image, StyleSheet, Text, View } from 'react-native';

import { sampleProduct } from '../../provided/product';

export default function CoreComponentsLab() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>DoneWithIt</Text>
      <Image
        source={sampleProduct.image}
        resizeMode="contain"
        accessible
        accessibilityLabel="Blue reading chair"
        style={styles.image}
      />
      <Text style={styles.name}>{sampleProduct.name}</Text>
      <Text style={styles.price}>{sampleProduct.price}</Text>
      <Text style={styles.description}>{sampleProduct.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 12 },
  heading: { fontSize: 28, fontWeight: '700' },
  image: { width: '100%', height: 220 },
  name: { fontSize: 22, fontWeight: '600' },
  price: { fontSize: 18 },
  description: { fontSize: 16 },
});
