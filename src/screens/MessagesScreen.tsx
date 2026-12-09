import { useRef, useState } from 'react';
import { FlatList, Modal, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ReanimatedSwipeable, { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import ListItem from '../components/ListItem';
import { longMessages } from '../data/longMessages';
import type { Message } from '../data/marketplace';
import { theme } from '../theme/theme';
type RowProps = { item: Message; selected: boolean; onSelect: () => void; onRead: () => void };
function MessageRow({ item, selected, onSelect, onRead }: RowProps) {
  const swipe = useRef<SwipeableMethods>(null);
  const [open, setOpen] = useState(false);
  function markRead() { onRead(); swipe.current?.close(); }
  return <View>
    <ReanimatedSwipeable ref={swipe} overshootRight={false} rightThreshold={40}
      onSwipeableOpen={() => setOpen(true)} onSwipeableClose={() => setOpen(false)}
      renderRightActions={() => <View style={styles.action} accessibilityElementsHidden={!open}
        importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}>
        {open ? <AppButton label="Mark read" onPress={markRead} /> : null}
      </View>}>
      <ListItem title={item.title} subtitle={item.subtitle} image={item.image} selected={selected}
        onPress={onSelect} showChevron titleNumberOfLines={1} subtitleNumberOfLines={2} />
    </ReanimatedSwipeable>
    <AppButton label={'Mark read: ' + item.id} variant="secondary" onPress={markRead} />
  </View>;
}
export default function MessagesScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('Select a message to read its full text.');
  const [detailsVisible, setDetailsVisible] = useState(false);
  const selected = longMessages.find(item => item.id === selectedId);
  return <View style={styles.screen}>
    <AppText accessibilityLiveRegion="polite">{feedback}</AppText>
    <AppButton label="Read full selected message" disabled={!selected} onPress={() => setDetailsVisible(true)} />
    <FlatList<Message> data={longMessages} extraData={selectedId} keyExtractor={item => item.id}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      renderItem={({ item }) => <MessageRow item={item} selected={item.id === selectedId}
        onSelect={() => setSelectedId(item.id)} onRead={() => setFeedback('Marked ' + item.id + ' as read locally.')} />} />
    <Modal visible={detailsVisible} onRequestClose={() => setDetailsVisible(false)}>
      <SafeAreaView style={styles.screen} accessibilityViewIsModal>
        <AppButton label="Close full message" onPress={() => setDetailsVisible(false)} />
        <ScrollView contentContainerStyle={{ gap: 16 }}>
          <AppText variant="title">{selected?.title}</AppText><AppText>{selected?.subtitle}</AppText>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12, backgroundColor: theme.colors.background },
  action: { width: 112, paddingLeft: 8, justifyContent: 'center' },
});
