import { FlatList, StyleSheet, View } from 'react-native';
import AppText from '../../components/AppText';
import AppButton from '../../components/AppButton';
import ListItem from '../../components/ListItem';
import { messages, type Message } from '../../data/marketplace';

type MessageRowProps = { item: Message; selected: boolean; onSelect: () => void; onMarkRead: () => void };
function MessageRow({ item, selected, onSelect, onMarkRead }: MessageRowProps) {
  // TODO M06.2.3: wrap the ListItem in ReanimatedSwipeable; reveal a 112 dp Mark read action.
  return <View>
    <ListItem title={item.title} subtitle={item.subtitle} image={item.image} selected={selected} onPress={onSelect} />
    {/* Keep this real, labelled alternative to the swipe action. */}
    <AppButton label={'Mark read: ' + item.title} variant="secondary" onPress={onMarkRead} />
  </View>;
}
export default function InteractiveListLab() {
  // TODO M06.2.1: selected stable id and feedback must be local state.
  const selectedId: string | null = null;
  const feedback = 'No message marked read.';
  function selectMessage(id: string) { /* TODO: select this id. */ void id; }
  function markRead(id: string) { /* TODO: update feedback without deleting data. */ void id; }
  return <View style={styles.screen}>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
    <FlatList<Message> data={messages} keyExtractor={item => item.id}
      renderItem={({ item }) => <MessageRow item={item} selected={item.id === selectedId}
        onSelect={() => selectMessage(item.id)} onMarkRead={() => markRead(item.id)} />}
      // TODO M06.2.2: add extraData and an 8 dp ItemSeparatorComponent.
    />
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  // TODO M06.2.2: separator style.
});
