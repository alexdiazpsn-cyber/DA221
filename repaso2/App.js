// 1. Importaciones
import RegistroLibrosScreen from './screens/BookScreen';
import { StyleSheet, View } from 'react-native';

// 2. Componente principal
export default function App() {
  return (
    <View style={styles.container}>
      <RegistroLibrosScreen />
    </View>
  );
}

// 3. Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
