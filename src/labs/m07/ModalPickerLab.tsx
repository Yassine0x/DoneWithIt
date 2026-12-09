import { useState } from 'react';
import AppText from '../../components/AppText';
import AppModalPicker from '../../components/AppModalPicker';
import type { Category } from '../../data/categories';
import LabPage from '../../provided/LabPage';
export default function ModalPickerLab() {
  const [category, setCategory] = useState<Category | null>(null);
  return <LabPage>
    <AppText variant="title">Modal category selection</AppText>
    <AppModalPicker value={category} onChange={setCategory} accessibilityLabel="Modal listing category" />
    <AppText accessibilityLiveRegion="polite">Selected category: {category?.label ?? 'None'}</AppText>
  </LabPage>;
}
