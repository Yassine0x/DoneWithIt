import { SafeAreaProvider } from 'react-native-safe-area-context';
import ClassroomFonts from './src/provided/ClassroomFonts';
import { StatusBar } from 'expo-status-bar';
import ExercisePreview from './src/provided/ExercisePreview';

export default function App() {
  return <SafeAreaProvider><ClassroomFonts><StatusBar style="dark" /><ExercisePreview /></ClassroomFonts></SafeAreaProvider>;
}
