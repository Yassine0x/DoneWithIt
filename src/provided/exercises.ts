import type { ComponentType } from 'react';
import Screen0 from '../labs/m07/TextInputLab';
import Screen1 from '../labs/m07/PickerLab';
import Screen2 from '../labs/m07/ModalPickerLab';
// Non-navigational classroom preview; unmounting resets exercise state.
export const exercises: { id: string; title: string; Screen: ComponentType }[] = [
  { id: 'M07.1', title: 'Create Polished Text Inputs', Screen: Screen0 },
  { id: 'M07.2', title: 'Build Custom Pickers', Screen: Screen1 },
  { id: 'M07.3', title: 'Implement Modal Pickers', Screen: Screen2 },
];
