// 1. Importaciones
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// 2. Componente principal
export default function BookScreen() {
  const [mostrarSplash, setMostrarSplash] = useState(true);
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [genero, setGenero] = useState('');
  const [libros, setLibros] = useState([]);
  const [guardando, setGuardando] = useState(false);

  // Temporizador del Splash Screen
  useEffect(() => {
    const temporizador = setTimeout(() => {
      setMostrarSplash(false);
    }, 2000);

    return () => clearTimeout(temporizador);
  }, []);

  function agregarLibro() {
    if (titulo === '' || autor === '' || genero === '') {
      Alert.alert('Error', 'Llena todos los campos.');
    } else {
      setGuardando(true);

      setTimeout(() => {
        setLibros([
          ...libros,
          {
            id: Date.now().toString(),
            titulo: titulo,
            autor: autor,
            genero: genero,
          },
        ]);
        setTitulo('');
        setAutor('');
        setGenero('');
        setGuardando(false);
        Alert.alert('Listo', 'El libro se agregó a la lista.');
      }, 4000);
    }
  }

  // Pantalla de bienvenida
  if (mostrarSplash) {
    return (
      <View style={styles.splash}>
        <Text style={styles.splashTitle}>Bienvenido</Text>
        <Text style={styles.splashDescription}>Registro de libros leídos</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de libros leídos</Text>

      <TextInput
        style={styles.input}
        placeholder="Título del libro"
        value={titulo}
        onChangeText={setTitulo}
      />
      <TextInput
        style={styles.input}
        placeholder="Autor"
        value={autor}
        onChangeText={setAutor}
      />
      <TextInput
        style={styles.input}
        placeholder="Género"
        value={genero}
        onChangeText={setGenero}
      />

      <Pressable
        style={styles.button}
        onPress={agregarLibro}
        disabled={guardando}
      >
        <Text style={styles.buttonText}>Agregar libro</Text>
      </Pressable>

      {guardando && <ActivityIndicator size="large" />}

      <Text style={styles.subtitle}>Mis libros</Text>
      <FlatList
        data={libros}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.book}>
            <Text>{item.titulo}</Text>
            <Text>Autor: {item.autor}</Text>
            <Text>Género: {item.genero}</Text>
          </View>
        )}
      />
    </View>
  );
}

// 3. Estilos
const styles = StyleSheet.create({
  splash: {
    flex: 1,
    width: '100%',
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },
  splashDescription: {
    color: '#FFFFFF',
    fontSize: 18,
    marginTop: 10,
  },
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999999',
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  book: {
    backgroundColor: '#F8FAFC',
    padding: 10,
    marginVertical: 3,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 4,
  },
});
