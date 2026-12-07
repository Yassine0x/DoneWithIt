import type { TextStyle } from 'react-native';
export type TypographyVariant = 'body' | 'title' | 'caption';
// TODO M05.2.1: centralize the three measured variants here.
export const typography: Record<TypographyVariant, TextStyle> = {
  body: {}, title: {}, caption: {},
};
