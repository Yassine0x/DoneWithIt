import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function getCollectionGuidance() {
  if (Platform.OS === 'ios') {
    return 'Agree on a public meeting place and keep your iPhone charged for the trip.';
  }
  if (Platform.OS === 'android') {
    return 'Agree on a public meeting place and keep your Android phone charged for the trip.';
  }
  return 'Agree on a public meeting place and note the address before you leave.';
}

export default function PlatformLab() {
  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.container}>
      <View style={styles.panel}>
        <Text style={styles.title}>DoneWithIt - local collection</Text>
        <Text>Contact the seller before collecting your chair.</Text>
        <Text>Platform: {Platform.OS}</Text>
        <Text>{getCollectionGuidance()}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#efe8dc' },
  panel: {
    padding: 24,
    gap: 16,
    backgroundColor: 'white',
    ...Platform.select({
      ios: { borderWidth: 1, borderColor: '#b8b0a2', borderRadius: 16 },
      android: { borderWidth: 2, borderColor: 'teal', borderRadius: 4 },
      default: { borderWidth: 1, borderColor: '#b8b0a2', borderRadius: 8 },
    }),
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif', default: 'sans-serif' }),
  },
});
