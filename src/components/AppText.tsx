import { Text, type TextProps } from 'react-native';
import type { TypographyVariant } from '../theme/typography';

export type AppTextProps = TextProps & { variant?: TypographyVariant };
export default function AppText({ variant = 'body', children, style, ...props }: AppTextProps) {
  // TODO M05.2.2: base font + variant + consumer style, in that order. Forward native props.
  void variant;
  return <Text {...props} style={style}>{children}</Text>;
}
