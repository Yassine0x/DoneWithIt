import { StyleSheet, Text, View } from 'react-native';

export default function PlatformLab() {
  // TODO M03.3: use SafeAreaView from react-native-safe-area-context, Platform.OS and Platform.select.
  return (
    <View style={styles.container}>
      <View style={styles.panel}>
        <Text style={styles.title}>DoneWithIt - local collection</Text>
        <Text>Contact the seller before collecting your chair.</Text>
        <Text>TODO: show the current platform and its collection guidance.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#efe8dc' },
  panel: { padding: 24, gap: 16, backgroundColor: 'white' },
  title: { fontSize: 22, fontWeight: '600' },
  // TODO M03.3: platform-specific font choice, border and corner treatment.
});
