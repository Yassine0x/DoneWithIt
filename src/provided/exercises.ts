import type { ComponentType } from 'react';
import CoreComponentsLab from '../labs/m03/CoreComponentsLab';
import InteractionsLab from '../labs/m03/InteractionsLab';
import PlatformLab from '../labs/m03/PlatformLab';
// Provided educational preview registry; this is not marketplace navigation.
export const exercises: { id: string; title: string; Screen: ComponentType }[] = [
  { id: 'core', title: 'Build Basic UI Components', Screen: CoreComponentsLab },
  { id: 'interactions', title: 'Implement User Interactions', Screen: InteractionsLab },
  { id: 'platform', title: 'Apply Styling and Platform Adaptations', Screen: PlatformLab },
];
