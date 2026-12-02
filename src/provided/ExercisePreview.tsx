// Instructor-provided classroom infrastructure. Keep this out of future app navigation.
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { exercises } from './exercises';

export default function ExercisePreview() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = exercises.find(exercise => exercise.id === selectedId);
  if (selected) {
    const Screen = selected.Screen;
    return (
      <View style={styles.root}>
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.header}>
          <Pressable accessibilityRole="button" accessibilityLabel="Back to exercises"
            onPress={() => setSelectedId(null)} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <Text style={styles.link}>Back to exercises</Text>
          </Pressable>
        </SafeAreaView>
        <View style={styles.content}>
          {selectedId === 'platform' || selectedId === 'welcome' || selectedId === 'image' ? <Screen /> : (
            <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.content}>
              {selectedId === 'core' || selectedId === 'interactions' ?
                <ScrollView><Screen /></ScrollView> : <Screen />}
            </SafeAreaView>
          )}
        </View>
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.menu}>
        <Text style={styles.title}>DoneWithIt classroom</Text>
        <Text>Choose an independent exercise. Returning here resets local exercise state.</Text>
        {exercises.map(exercise => (
          <Pressable key={exercise.id} accessibilityRole="button" onPress={() => setSelectedId(exercise.id)}
            style={({ pressed }) => [styles.button, styles.entry, pressed && styles.pressed]}>
            <Text style={styles.link}>{exercise.title}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff9eb' },
  header: { backgroundColor: '#fff9eb' },
  content: { flex: 1 },
  menu: { padding: 20, gap: 16 },
  title: { fontSize: 26, fontWeight: '700', color: '#285c70' },
  button: { minHeight: 48, padding: 14, justifyContent: 'center' },
  entry: { borderWidth: 1, borderColor: '#285c70', borderRadius: 8 },
  link: { fontSize: 16, color: '#285c70', fontWeight: '600' },
  pressed: { opacity: 0.55 },
});
