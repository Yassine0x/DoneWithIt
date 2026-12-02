import type { ComponentType } from 'react';
import ResponsiveLab from '../labs/m04/ResponsiveLab';
import FlexboxLab from '../labs/m04/FlexboxLab';
import AdvancedFlexboxLab from '../labs/m04/AdvancedFlexboxLab';
import WelcomeScreen from '../screens/WelcomeScreen';
import ImageViewingScreen from '../screens/ImageViewingScreen';
// Provided educational preview registry; not marketplace navigation.
export const exercises: { id: string; title: string; Screen: ComponentType }[] = [
  { id: 'responsive', title: 'Build With Responsive Dimensions', Screen: ResponsiveLab },
  { id: 'flexbox', title: 'Solve Flexbox Layout Exercises', Screen: FlexboxLab },
  { id: 'advanced', title: 'Build Complex Flexbox Layouts', Screen: AdvancedFlexboxLab },
  { id: 'welcome', title: 'Build the Welcome and Image Screens - Welcome', Screen: WelcomeScreen },
  { id: 'image', title: 'Build the Welcome and Image Screens - Image', Screen: ImageViewingScreen },
];
