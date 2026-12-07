import { ScrollView, StyleSheet, Text } from 'react-native';
import AppText from '../../components/AppText';

export default function TypographyLab() {
  // TODO M05.2.3: replace the three duplicated Text styles with AppText variants.
  // Keep the override example to demonstrate that a consumer style comes last.
  return <ScrollView contentContainerStyle={styles.screen}>
    <Text style={styles.title}>DoneWithIt</Text>
    <Text style={styles.body}>Good things deserve another chapter. This body copy must remain readable when system text is enlarged.</Text>
    <Text style={styles.caption}>Local collection only</Text>
    <AppText variant="caption" style={styles.override} testID="typography-override">Consumer override</AppText>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { padding: 24, gap: 16 },
  title: { fontSize: 26, lineHeight: 32, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 24 },
  caption: { fontSize: 13, lineHeight: 18 },
  override: { color: '#70410d', fontWeight: '700' },
});
