import type { ComponentType } from 'react';
import Screen0 from '../labs/m08/LoginFormLab';
import Screen1 from '../labs/m08/ValidationLab';
import Screen2 from '../labs/m08/FormComponentsLab';
import Screen3 from '../screens/ListingEditScreen';
// Non-navigational classroom preview; unmounting resets exercise state.
export const exercises: { id: string; title: string; Screen: ComponentType }[] = [
  { id: 'M08.1', title: 'Create the Login Form', Screen: Screen0 },
  { id: 'M08.2', title: 'Implement Validation Rules', Screen: Screen1 },
  { id: 'M08.3', title: 'Build the Form Component Library', Screen: Screen2 },
  { id: 'M08.4', title: 'Create the Edit Listing Screen', Screen: Screen3 },
];
