import { categories } from '../../data/categories';
export type ListingValues = { title: string; price: string; categoryId: string; description: string };
export const emptyListing: ListingValues = { title: '', price: '', categoryId: '', description: '' };
export const categoryIds = categories.map(item => item.id);
