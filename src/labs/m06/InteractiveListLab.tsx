import { useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import ReanimatedSwipeable, { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import AppText from '../../components/AppText';
import AppButton from '../../components/AppButton';
import ListItem from '../../components/ListItem';
import { messages, type Message } from '../../data/marketplace';

type MessageRowProps = { item: Message; selected: boolean; onSelect: () => void; onMarkRead: () => void };
function MessageRow({ item, selected, onSelect, onMarkRead }: MessageRowProps) {
  const swipeable = useRef<SwipeableMethods>(null);
  const [actionOpen, setActionOpen] = useState(false);
  function markRead() {
    onMarkRead();
    swipeable.current?.close();
  }
  return <View>
    <ReanimatedSwipeable ref={swipeable} overshootRight={false} rightThreshold={40}
      onSwipeableOpen={() => setActionOpen(true)} onSwipeableClose={() => setActionOpen(false)}
      renderRightActions={() => <View style={styles.action} accessibilityElementsHidden={!actionOpen}
        importantForAccessibility={actionOpen ? 'auto' : 'no-hide-descendants'}>{actionOpen ? <AppButton label="Mark read" onPress={markRead} /> : null}</View>}>
      <ListItem title={item.title} subtitle={item.subtitle} image={item.image} selected={selected} onPress={onSelect} />
    </ReanimatedSwipeable>
    <AppButton label={'Mark read: ' + item.title} variant="secondary" onPress={markRead} />
  </View>;
}
export default function InteractiveListLab() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('No message marked read.');
  function markRead(id: string) { setFeedback('Marked ' + id + ' as read locally.'); }
  return <View style={styles.screen}>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
    <FlatList<Message> data={messages} extraData={selectedId} keyExtractor={item => item.id}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => <MessageRow item={item} selected={item.id === selectedId}
        onSelect={() => setSelectedId(item.id)} onMarkRead={() => markRead(item.id)} />} />
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  separator: { height: 8 }, action: { width: 112, justifyContent: 'center', paddingLeft: 8 },
});
