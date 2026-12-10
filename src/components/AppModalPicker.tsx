import { useState } from 'react';
import { FlatList, Modal, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from './AppButton';
import AppText from './AppText';
import ListItem from './ListItem';
import PickerTrigger from '../provided/m07/PickerTrigger';
import { categories, type Category } from '../data/categories';
import { theme } from '../theme/theme';

export type AppModalPickerProps = {
  value: Category | null; onChange: (item: Category | null) => void; accessibilityLabel: string;
};

function Separator() {
  return <View style={styles.separator} />;
}

export default function AppModalPicker({ value, onChange, accessibilityLabel }: AppModalPickerProps) {
  const [visible, setVisible] = useState(false);

  function select(item: Category | null) {
    onChange(item);
    setVisible(false);
  }
  function cancel() {
    setVisible(false);
  }

  return <View style={styles.container}>
    <PickerTrigger selectedItem={value} onPress={() => setVisible(true)} accessibilityLabel={accessibilityLabel} />
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={cancel}>
      <SafeAreaView style={styles.modal}>
        <AppText variant="title">{accessibilityLabel}</AppText>
        <FlatList<Category>
          data={categories}
          keyExtractor={item => item.id}
          extraData={value}
          ItemSeparatorComponent={Separator}
          renderItem={({ item }) => (
            <ListItem title={item.label} icon={item.icon} selected={item.id === value?.id} onPress={() => select(item)} />
          )}
          style={styles.list}
        />
        <AppButton label="Clear category" variant="secondary" onPress={() => select(null)} />
        <AppButton label="Cancel category selection" variant="secondary" onPress={cancel} />
      </SafeAreaView>
    </Modal>
  </View>;
}

const styles = StyleSheet.create({
  container: { gap: theme.spacing.md },
  modal: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.md, gap: theme.spacing.md },
  list: { flex: 1 },
  separator: { height: theme.spacing.sm },
});
