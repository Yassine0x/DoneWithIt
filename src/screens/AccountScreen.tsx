import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AccountScreen() {
  // TODO M06.3a: compose the supplied M05 components into a clearly labelled account preview.
  return <ScrollView contentContainerStyle={styles.screen}>
    <Text>Account preview</Text>
    <View><Text>TODO: profile and three static menu rows.</Text></View>
  </ScrollView>;
}
const styles = StyleSheet.create({ screen: { padding: 24, gap: 16 } });
