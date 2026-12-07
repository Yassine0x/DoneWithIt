import { Image, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  return (
    <ImageBackground source={require('../../assets/images/welcome-room.png')} style={styles.background} resizeMode="cover">
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.brand}>
            <Image source={require('../../assets/branding/donewithit-mark.png')} style={styles.logo}
              accessibilityLabel="DoneWithIt check mark" />
            <Text style={styles.title}>DoneWithIt</Text>
            <Text style={styles.tagline}>Good things deserve another chapter.</Text>
          </View>
          <View style={styles.actions}>
            <View style={styles.login}><Text style={styles.actionText}>Login - coming later</Text></View>
            <View style={styles.register}><Text style={styles.actionText}>Register - coming later</Text></View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  background: { flex: 1 },
  safe: { flex: 1, backgroundColor: '#ffffff40' },
  content: { flexGrow: 1, justifyContent: 'space-between', padding: 24, gap: 40 },
  brand: { alignItems: 'center', backgroundColor: '#fff9ebee', padding: 20, borderRadius: 16 },
  logo: { width: 72, height: 72 },
  title: { fontSize: 32, fontWeight: '700', color: '#285c70', textAlign: 'center' },
  tagline: { fontSize: 18, textAlign: 'center', color: '#233e48', marginTop: 8 },
  actions: { gap: 12, width: '100%', maxWidth: 480, alignSelf: 'center' },
  login: { minHeight: 52, padding: 16, alignItems: 'center', backgroundColor: '#285c70' },
  register: { minHeight: 52, padding: 16, alignItems: 'center', backgroundColor: '#70410d' },
  actionText: { color: 'white', fontSize: 18, fontWeight: '600', textAlign: 'center' },
});
