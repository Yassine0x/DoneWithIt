import { StyleSheet, Text, View } from 'react-native';
export default function WelcomeScreen() {
  // TODO M04.4a: local ImageBackground, mark, wordmark, tagline and visual actions.
  return <View style={styles.container}><Text>WelcomeScreen - ready to build</Text></View>;
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#efe8dc' },
});
