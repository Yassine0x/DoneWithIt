import { useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import ReanimatedSwipeable, { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import AppText from '../../components/AppText';
import AppButton from '../../components/AppButton';
import ListItem from '../../components/ListItem';
import { messages, type Message } from '../../data/marketplace';

type MessageRowProps = { item: Message; selected: boolean; onSelect: () => void; onMarkRead: () => void };
function MessageRow({ item, selected, onSelect, onMarkRead }: MessageRowProps) {
  const swipeableRef = useRef<SwipeableMethods>(null);
  const [actionOpen, setActionOpen] = useState(false);

  function handleMarkRead() {
    onMarkRead();
    swipeableRef.current?.close();
  }

  return <View>
    <ReanimatedSwipeable
      ref={swipeableRef}
      overshootRight={false}
      rightThreshold={40}
      onSwipeableOpen={() => setActionOpen(true)}
      onSwipeableClose={() => setActionOpen(false)}
      renderRightActions={() => (
        <View
          style={styles.action}
          accessibilityElementsHidden={!actionOpen}
          importantForAccessibility={actionOpen ? 'auto' : 'no-hide-descendants'}>
          {actionOpen ? <AppButton label="Mark read" onPress={handleMarkRead} /> : null}
        </View>
      )}>
      <ListItem title={item.title} subtitle={item.subtitle} image={item.image} selected={selected} onPress={onSelect} />
    </ReanimatedSwipeable>
    {/* Keep this real, labelled alternative to the swipe action. */}
    <AppButton label={'Mark read: ' + item.title} variant="secondary" onPress={handleMarkRead} />
  </View>;
}

function Separator() {
  return <View style={styles.separator} />;
}

export default function InteractiveListLab() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('No message marked read.');
  function selectMessage(id: string) { setSelectedId(id); }
  function markRead(id: string) { setFeedback('Marked ' + id + ' as read locally.'); }
  return <View style={styles.screen}>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
    <FlatList<Message> data={messages} keyExtractor={item => item.id}
      extraData={selectedId}
      ItemSeparatorComponent={Separator}
      renderItem={({ item }) => <MessageRow item={item} selected={item.id === selectedId}
        onSelect={() => selectMessage(item.id)} onMarkRead={() => markRead(item.id)} />}
    />
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  separator: { height: 8 },
  action: { width: 112, justifyContent: 'center', paddingLeft: 8 },
});
