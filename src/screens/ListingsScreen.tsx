import { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import { initialListings, type Listing } from '../data/marketplace';

export default function ListingsScreen() {
  const [listings, setListings] = useState<Listing[]>([...initialListings]);
  const [refreshing, setRefreshing] = useState(false);
  const [feedback, setFeedback] = useState('Local preview only.');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);
  function deleteListing(id: string) {
    setListings(current => current.filter(item => item.id !== id));
    setFeedback('Deleted ' + id + ' locally.');
  }
  function refreshListings() {
    if (timer.current !== null) return;
    setRefreshing(true);
    timer.current = setTimeout(() => {
      setListings([...initialListings]);
      setRefreshing(false);
      setFeedback('Sample listings restored. No network request.');
      timer.current = null;
    }, 800);
  }
  return <View style={styles.screen}>
    <AppText variant="title">Marketplace listings</AppText>
    <AppText accessibilityLiveRegion="polite">{listings.length} listings. {feedback}</AppText>
    <AppButton label={refreshing ? 'Restoring sample data...' : 'Restore sample data'} onPress={refreshListings} disabled={refreshing} variant="secondary" />
    <FlatList<Listing> data={listings} keyExtractor={item => item.id} contentContainerStyle={styles.content}
      refreshing={refreshing} onRefresh={refreshListings} alwaysBounceVertical
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={<AppText>No listings. Pull to refresh or use Restore sample data.</AppText>}
      renderItem={({ item }) => <View style={styles.entry}>
        <Card image={item.image} title={item.title} subtitle={item.price} />
        <AppButton label={'Delete ' + item.title} variant="danger" onPress={() => deleteListing(item.id)} />
      </View>} />
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 }, content: { flexGrow: 1, paddingBottom: 16 },
  entry: { gap: 8 }, separator: { height: 16 },
});
