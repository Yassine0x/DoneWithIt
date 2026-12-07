import type { ImageSourcePropType } from 'react-native';

export type Listing = { id: string; title: string; price: string; image: ImageSourcePropType };
export type Message = { id: string; title: string; subtitle: string; image: ImageSourcePropType };
const chair = require('../../assets/images/blue-chair.png');
const lamp = require('../../assets/images/desk-lamp.png');

export const initialListings: Listing[] = [
  { id: 'listing-chair', title: 'Blue reading chair', price: 'EUR 45', image: chair },
  { id: 'listing-lamp', title: 'Desk lamp', price: 'EUR 18', image: lamp },
  { id: 'listing-chair-pair', title: 'Pair of reading chairs', price: 'EUR 80', image: chair },
];
// IDs are deterministic data identifiers, not render-time array index keys.
export const messages: Message[] = Array.from({ length: 16 }, (_, index) => ({
  id: 'message-' + String(index + 1).padStart(2, '0'),
  title: 'Collection enquiry ' + String(index + 1).padStart(2, '0'),
  subtitle: 'Demo buyer ' + (index + 1) + ': Is this item still available for local collection?',
  image: index % 2 === 0 ? chair : lamp,
}));
