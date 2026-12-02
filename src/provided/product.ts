// Provided data, shared by independent labs. Not a reusable UI component.
import type { ImageSourcePropType } from 'react-native';
export const sampleProduct: {
  name: string; price: string; description: string; image: ImageSourcePropType;
} = {
  name: 'Blue reading chair',
  price: 'EUR 45',
  description: 'A comfortable second-hand chair in good condition. Local collection.',
  image: require('../../assets/images/blue-chair.png'),
};
