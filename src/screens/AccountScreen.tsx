import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import ListItem from '../components/ListItem';
import { theme } from '../theme/theme';

export default function AccountScreen() {
  return <ScrollView contentContainerStyle={styles.screen}>
    <AppText variant="title">Account preview</AppText>
    <ListItem title="Demo Learner" subtitle="learner@example.test" icon="person-outline" />
    <AppText variant="caption">Static previews only. No account operation is performed.</AppText>
    <View style={styles.group}>
      <ListItem title="My Listings" subtitle="Preview only" icon="pricetag-outline" />
      <View style={styles.separator} />
      <ListItem title="My Messages" subtitle="Preview only" icon="mail-outline" />
      <View style={styles.separator} />
      <ListItem title="Log Out" subtitle="Preview only" icon="log-out-outline" />
    </View>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { padding: theme.spacing.lg, gap: theme.spacing.md },
  group: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radii.card, overflow: 'hidden' },
  separator: { height: 1, backgroundColor: theme.colors.border },
});
