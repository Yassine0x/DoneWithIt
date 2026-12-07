import type { PropsWithChildren } from 'react';
import { useFonts } from 'expo-font';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

// Supplied setup, not an exercise: load the bundled glyph font through Expo's public API
// before RNVI renders. This avoids its late native-loader failure observed in SDK 58 Expo Go.
const iconFonts = { Ionicons: require('@react-native-vector-icons/ionicons/fonts/Ionicons.ttf') };
export default function ClassroomFonts({ children }: PropsWithChildren) {
  const [loaded, error] = useFonts(iconFonts);
  if (error) {
    return <View style={styles.status}><Text>Icons could not be loaded. Restart the preview.</Text></View>;
  }
  if (!loaded) {
    return <View style={styles.status}><ActivityIndicator color="#285c70" /><Text>Loading local icons...</Text></View>;
  }
  return <>{children}</>;
}
const styles = StyleSheet.create({
  status: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16, backgroundColor: '#fff9eb' },
});
