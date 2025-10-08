import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ToDoList from './components/ToDoList';


export default function App() {

  return (

    <SafeAreaView style={styles.container}>
      <ToDoList/>
    </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  main: {
    marginBottom: 30,
    padding: 10,
    backgroundColor: 'pink',
  },
});
