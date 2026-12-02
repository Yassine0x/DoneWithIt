import { StyleSheet, Text, View } from 'react-native';

export default function CoreComponentsLab() {
  // TODO M03.1: compose View, Text and Image using sampleProduct from ../../provided/product.
  return (
    <View style={styles.container}>
      <Text>Build Basic UI Components</Text>
      <Text>TODO: add the DoneWithIt heading and the blue reading chair listing.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  // TODO M03.1: add essential image and text styles.
});
