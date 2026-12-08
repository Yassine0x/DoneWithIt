import { FlatList, StyleSheet, View } from 'react-native';
import AppText from '../../components/AppText';
import AppButton from '../../components/AppButton';
import ListItem from '../../components/ListItem';
import { messages, type Message } from '../../data/marketplace';
import { useState } from 'react';

export default function FlatListLab() {
  const [showEmpty, setShowEmpty] = useState(false); // Supplied empty-state test fixture.
  const data: Message[] = showEmpty ? [] : messages;
  return <View style={styles.screen}>
    <AppButton label={showEmpty ? 'Show messages' : 'Show empty sample'} variant="secondary" onPress={() => setShowEmpty(current => !current)} />
    <FlatList<Message>
      data={data}
      keyExtractor={item => item.id}
      renderItem={({ item }) => <ListItem title={item.title} subtitle={item.subtitle} image={item.image} />}
      ListEmptyComponent={<AppText>No messages in this sample</AppText>}
      contentContainerStyle={styles.content}
    />
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 16 }, content: { gap: 8, flexGrow: 1 },
});
