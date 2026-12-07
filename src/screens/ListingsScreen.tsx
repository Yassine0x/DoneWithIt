import { useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import { initialListings, type Listing } from '../data/marketplace';

export default function ListingsScreen() {
  // TODO M06.3b.1: replace these constants with local state.
  const listings: Listing[] = [...initialListings];
  const refreshing = false;
  const feedback = 'Local preview only.';
  // PROVIDED timer lifecycle: keep cleanup and the re-entry guard.
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current !== null) clearTimeout(timer.current); }, []);
  function deleteListing(id: string) { /* TODO M06.3b.2: immutable deletion by id. */ void id; }
  function refreshListings() {
    if (timer.current !== null) return;
    // TODO M06.3b.3: begin refreshing.
    timer.current = setTimeout(() => {
      // TODO M06.3b.3: restore sample data, end refreshing, update feedback.
      timer.current = null;
    }, 800);
  }
  return <View style={styles.screen}>
    <AppText variant="title">Marketplace listings</AppText>
    <AppText accessibilityLiveRegion="polite">{listings.length} listings. {feedback}</AppText>
    <AppButton label={refreshing ? 'Restoring sample data...' : 'Restore sample data'} onPress={refreshListings} disabled={refreshing} variant="secondary" />
    {/* TODO M06.3b.4: replace static mapping with FlatList, separators, empty state and pull-to-refresh. */}
    <ScrollView contentContainerStyle={styles.content}>
      {listings.map(item => <View key={item.id} style={styles.entry}>
        <Card image={item.image} title={item.title} subtitle={item.price} />
        <AppButton label={'Delete ' + item.title} variant="danger" onPress={() => deleteListing(item.id)} />
      </View>)}
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 }, content: { flexGrow: 1, gap: 16 }, entry: { gap: 8 },
});
