import { Button, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

export default function InteractionsLab() {
  // TODO M03.2: replace local placeholders with details, favorite state and a confirmation alert.
  function showDetails() { /* TODO: Alert.alert with name and description. */ }
  function toggleFavorite() { /* TODO: toggle local boolean state. */ }
  function confirmReservation() { /* TODO: Cancel / Reserve alert, then local feedback. */ }
  return (
    <View style={styles.container}>
      <Image source={sampleProduct.image} style={styles.image} resizeMode="contain"
        accessibilityLabel="Blue reading chair" />
      <Text style={styles.title}>{sampleProduct.name} - {sampleProduct.price}</Text>
      <Button title="Show details" onPress={showDetails} />
      <Pressable onPress={toggleFavorite} style={styles.favorite} accessibilityRole="button"
        accessibilityLabel="Toggle favorite">
        <Text>Favorite (TODO)</Text>
      </Pressable>
      <Button title="Reserve locally" onPress={confirmReservation} />
      <Text accessibilityLiveRegion="polite">No reservation yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 16 },
  image: { width: '100%', height: 160 },
  title: { fontSize: 20, fontWeight: '600' },
  favorite: { padding: 16, minHeight: 48, backgroundColor: '#e4eff0' },
  // TODO M03.2: pressed-state feedback and selected-state styling.
});
