import { Image, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ImageBackground
      source={require('../../assets/images/welcome-room.png')}
      resizeMode="cover"
      style={styles.background}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingLeft: insets.left + 24,
            paddingRight: insets.right + 24,
            paddingBottom: insets.bottom + 24,
          },
        ]}>
        <View style={styles.brand}>
          <Image
            source={require('../../assets/branding/donewithit-mark.png')}
            accessible
            accessibilityLabel="DoneWithIt check mark"
            style={styles.mark}
          />
          <Text style={styles.wordmark}>DoneWithIt</Text>
          <Text style={styles.tagline}>Good things deserve another chapter.</Text>
        </View>
        <View style={styles.actions}>
          <View style={[styles.action, styles.login]}>
            <Text style={styles.loginText}>Login - coming later</Text>
          </View>
          <View style={[styles.action, styles.register]}>
            <Text style={styles.registerText}>Register - coming later</Text>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#efe8dc' },
  content: { flexGrow: 1, justifyContent: 'space-between', paddingTop: 24, gap: 32 },
  brand: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    alignItems: 'center',
    gap: 8,
    padding: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 249, 235, 0.9)',
  },
  mark: { width: 96, height: 96 },
  wordmark: { fontSize: 32, fontWeight: '700', color: '#285c70' },
  tagline: { fontSize: 18, textAlign: 'center', color: '#1f2a30' },
  actions: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: 12 },
  action: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  login: { backgroundColor: '#285c70' },
  register: { backgroundColor: '#fff9eb', borderWidth: 2, borderColor: '#285c70' },
  loginText: { fontSize: 16, fontWeight: '600', color: 'white', textAlign: 'center' },
  registerText: { fontSize: 16, fontWeight: '600', color: '#285c70', textAlign: 'center' },
});
