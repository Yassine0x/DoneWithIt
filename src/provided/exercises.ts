import type { ComponentType } from 'react';
import Screen0 from '../screens/MessagesScreen';
import Screen1 from '../labs/m09/CategoryPickerLab';
import Screen2 from '../labs/m09/SnippetPracticeLab';
// Non-navigational classroom preview; unmounting resets exercise state.
export const exercises: { id: string; title: string; Screen: ComponentType }[] = [
  { id: 'M09.1', title: 'Improve the Messages Screen', Screen: Screen0 },
  { id: 'M09.2', title: 'Create CategoryPickerItem', Screen: Screen1 },
  { id: 'M09.3', title: 'Set Up Custom Snippets', Screen: Screen2 },
];
