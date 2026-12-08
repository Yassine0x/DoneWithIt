import { Fragment } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import ListItem from '../components/ListItem';
import type { IconName } from '../components/Icon';
import { theme } from '../theme/theme';

const menuRows: { title: string; icon: IconName }[] = [
  { title: 'My Listings', icon: 'pricetag-outline' },
  { title: 'My Messages', icon: 'mail-outline' },
  { title: 'Log Out', icon: 'log-out-outline' },
];

export default function AccountScreen() {
  return <ScrollView contentContainerStyle={styles.screen}>
    <AppText variant="title">Account preview</AppText>
    <View style={styles.group}>
      <ListItem title="Demo Learner" subtitle="learner@example.test" icon="person-outline" />
    </View>
    <View style={styles.group}>
      {menuRows.map((row, index) => <Fragment key={row.title}>
        {index > 0 ? <View style={styles.separator} /> : null}
        <ListItem title={row.title} subtitle="Preview only" icon={row.icon} />
      </Fragment>)}
    </View>
    <AppText variant="caption">
      Fictitious account data. These rows are static previews: navigation, messages and log out are not implemented.
    </AppText>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen: { padding: 24, gap: 16 },
  group: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  separator: { height: 1, backgroundColor: theme.colors.border },
});
