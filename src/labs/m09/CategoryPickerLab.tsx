import { useState } from 'react';
import { useWindowDimensions } from 'react-native';
import AppText from '../../components/AppText';
import AppModalPicker from '../../components/AppModalPicker';
import CategoryPickerItem from '../../components/CategoryPickerItem';
import type { Category } from '../../data/categories';
import LabPage from '../../provided/LabPage';
export default function CategoryPickerLab() {
  const [standard, setStandard] = useState<Category | null>(null);
  const [custom, setCustom] = useState<Category | null>(null);
  const { width } = useWindowDimensions();
  return <LabPage>
    <AppText variant="title">Flexible category rendering</AppText>
    <AppText>Default list</AppText>
    <AppModalPicker value={standard} onChange={setStandard} accessibilityLabel="Standard category" />
    <AppText>Custom grid: {width >= 600 ? 3 : 2} columns</AppText>
    <AppModalPicker value={custom} onChange={setCustom} accessibilityLabel="Custom category"
      numColumns={width >= 600 ? 3 : 2} renderOption={props => <CategoryPickerItem {...props} />} />
    <AppText accessibilityLiveRegion="polite">Standard: {standard?.label ?? 'None'}. Custom: {custom?.label ?? 'None'}.</AppText>
  </LabPage>;
}
