import { StyleSheet, Text, View } from 'react-native';
export default function ImageViewingScreen() {
  // TODO M04.4b: local image, contain sizing, safe close/delete overlays and caption.
  return <View style={styles.container}><Text style={styles.text}>ImageViewingScreen - ready to build</Text></View>;
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#111820' },
  text: { color: 'white' },
});
