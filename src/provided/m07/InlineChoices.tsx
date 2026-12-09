import { View } from 'react-native';
import AppButton from '../../components/AppButton';
import { categories, type Category } from '../../data/categories';
export default function InlineChoices({ onSelect, onCancel }: { onSelect: (item: Category | null) => void; onCancel: () => void }) {
  return <View style={{ gap: 8 }}>
    {categories.map(item => <AppButton key={item.id} label={'Choose ' + item.label} onPress={() => onSelect(item)} />)}
    <AppButton label="Clear category" onPress={() => onSelect(null)} variant="secondary" />
    <AppButton label="Cancel choices" onPress={onCancel} variant="secondary" />
  </View>;
}
