import type { ComponentType } from 'react';
import VisualStylesLab from '../labs/m05/VisualStylesLab';
import TypographyLab from '../labs/m05/TypographyLab';
import IconsPlatformLab from '../labs/m05/IconsPlatformLab';
import ReusableComponentsLab from '../labs/m05/ReusableComponentsLab';
// Supplied classroom registry, distinct from future marketplace routing.
export const exercises: { id: string; title: string; Screen: ComponentType }[] = [
  { id: 'visual', title: 'Apply Visual Styles', Screen: VisualStylesLab },
  { id: 'typography', title: 'Create Reusable Style Components', Screen: TypographyLab },
  { id: 'icons', title: 'Implement Icons and Platform Styles', Screen: IconsPlatformLab },
  { id: 'components', title: 'Build Button, Card, and ListItem Components', Screen: ReusableComponentsLab },
];
