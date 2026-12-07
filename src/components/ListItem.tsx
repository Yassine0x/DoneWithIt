import { Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { AppText, type IconName } from '../provided/m05/Prerequisites';

export type ListItemProps = {
  title: string; subtitle?: string; image?: ImageSourcePropType; icon?: IconName;
  onPress?: () => void; selected?: boolean;
};
export default function ListItem({ title, subtitle, onPress }: ListItemProps) {
  // TODO M05.4.3: optional leading content, flexible multi-line copy, conditional interaction and selection.
  const content = <View style={styles.row}><AppText>{title}</AppText>{subtitle ? <AppText>{subtitle}</AppText> : null}</View>;
  return onPress ? <Pressable onPress={onPress}>{content}</Pressable> : content;
}
const styles = StyleSheet.create({ row: { padding: 8 } });
