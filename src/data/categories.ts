import type { IconName } from '../components/Icon';
export type Category = { id: string; label: string; icon: IconName };
export const categories: readonly Category[] = [
  { id: 'furniture', label: 'Furniture', icon: 'home-outline' },
  { id: 'clothing', label: 'Clothing', icon: 'shirt-outline' },
  { id: 'electronics', label: 'Electronics', icon: 'laptop-outline' },
  { id: 'books', label: 'Books', icon: 'book-outline' },
];
