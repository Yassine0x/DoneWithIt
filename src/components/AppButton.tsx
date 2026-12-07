import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '../provided/m05/Prerequisites';

export type AppButtonProps = {
  label: string; onPress: () => void; variant?: 'primary' | 'secondary' | 'danger'; disabled?: boolean;
};
export default function AppButton({ label, onPress, variant = 'primary', disabled = false }: AppButtonProps) {
  // TODO M05.4.1: visual variants, disabled input, pressed feedback and button semantics.
  void variant; void disabled;
  return <Pressable onPress={onPress} style={styles.button}><AppText>{label}</AppText></Pressable>;
}
const styles = StyleSheet.create({
  button: { padding: 8 },
});
