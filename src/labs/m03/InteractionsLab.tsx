import { useState } from 'react';
import { Alert, Button, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { sampleProduct } from '../../provided/product';

export default function InteractionsLab() {
  const [isFavorite, setIsFavorite] = useState(false);
  const [reservationMessage, setReservationMessage] = useState('No reservation yet.');

  function showDetails() {
    Alert.alert(sampleProduct.name, sampleProduct.description);
  }

  function toggleFavorite() {
    setIsFavorite(current => !current);
  }

  function confirmReservation() {
    Alert.alert('Reserve this product?', sampleProduct.name, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reserve', onPress: () => setReservationMessage('Reserved in this preview only.') },
    ]);
  }

  return (
    <View style={styles.container}>
      <Image source={sampleProduct.image} style={styles.image} resizeMode="contain"
        accessibilityLabel="Blue reading chair" />
      <Text style={styles.title}>{sampleProduct.name} - {sampleProduct.price}</Text>
      <Button title="Show details" onPress={showDetails} />
      <Pressable onPress={toggleFavorite}
        style={({ pressed }) => [
          styles.favorite,
          isFavorite && styles.favoriteSelected,
          pressed && styles.favoritePressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Toggle favorite"
        accessibilityState={{ selected: isFavorite }}>
        <Text>{isFavorite ? 'Saved to favorites' : 'Not in favorites'}</Text>
      </Pressable>
      <Button title="Reserve locally" onPress={confirmReservation} />
      <Text accessibilityLiveRegion="polite">{reservationMessage}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 16 },
  image: { width: '100%', height: 160 },
  title: { fontSize: 20, fontWeight: '600' },
  favorite: { padding: 16, minHeight: 48, backgroundColor: '#e4eff0' },
  favoriteSelected: { backgroundColor: '#f6cf7a' },
  favoritePressed: { opacity: 0.55 },
});
