import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ClassroomFonts from './src/provided/ClassroomFonts';
import { StatusBar } from 'expo-status-bar';
import ExercisePreview from './src/provided/ExercisePreview';

// Supplied once: gestures wrap the existing safe-area and classroom infrastructure.
export default function App() {
  return <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider><ClassroomFonts><StatusBar style="dark" /><ExercisePreview /></ClassroomFonts></SafeAreaProvider>
  </GestureHandlerRootView>;
}
