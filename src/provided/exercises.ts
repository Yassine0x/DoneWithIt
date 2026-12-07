import type { ComponentType } from 'react';
import FlatListLab from '../labs/m06/FlatListLab';
import InteractiveListLab from '../labs/m06/InteractiveListLab';
import AccountScreen from '../screens/AccountScreen';
import ListingsScreen from '../screens/ListingsScreen';
// Supplied non-navigational classroom registry: three activities, two independent integration screens.
export const exercises: { id: string; title: string; Screen: ComponentType }[] = [
  { id: 'flatlist', title: 'Implement FlatList', Screen: FlatListLab },
  { id: 'interactive-list', title: 'Build Interactive List Features', Screen: InteractiveListLab },
  { id: 'account', title: 'Build Account and Listings Screens - Account', Screen: AccountScreen },
  { id: 'listings', title: 'Build Account and Listings Screens - Listings', Screen: ListingsScreen },
];
