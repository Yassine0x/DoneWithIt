import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import ExercisePreview from './src/provided/ExercisePreview';

export default function App() {
  return <SafeAreaProvider><StatusBar style="dark" /><ExercisePreview /></SafeAreaProvider>;
}
