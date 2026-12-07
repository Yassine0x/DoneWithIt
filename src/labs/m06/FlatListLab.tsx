import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '../../components/AppText';
import AppButton from '../../components/AppButton';
import ListItem from '../../components/ListItem';
import { messages } from '../../data/marketplace';
import { useState } from 'react';

export default function FlatListLab() {
  const [showEmpty, setShowEmpty] = useState(false); // Supplied empty-state test fixture.
  const data = showEmpty ? [] : messages;
  return <View style={styles.screen}>
    <AppButton label={showEmpty ? 'Show messages' : 'Show empty sample'} variant="secondary" onPress={() => setShowEmpty(current => !current)} />
    {/* TODO M06.1: replace this static excerpt with a typed FlatList of all data. */}
    <ScrollView contentContainerStyle={styles.content}>
      {data.slice(0, 3).map(item => <ListItem key={item.id} title={item.title} subtitle={item.subtitle} image={item.image} />)}
      <AppText>TODO: connect all sixteen messages and an empty component.</AppText>
    </ScrollView>
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 16 }, content: { gap: 8, flexGrow: 1 },
});
