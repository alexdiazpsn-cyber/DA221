import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  Button,
  Alert,
  Platform,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';

// Alert.alert no funciona en web, por eso se usa window.alert ahí
const mostrarAlerta = (titulo, mensaje) => {
  if (Platform.OS === 'web') {
    window.alert(`${titulo}\n\n${mensaje}`);
  } else {
    Alert.alert(titulo, mensaje);
  }
};

export default function App() {
  const [nombre, setNombre] = useState('');
  const [carrera, setCarrera] = useState('');
  const [semestre, setSemestre] = useState('');
  const [taller, setTaller] = useState(false);
  const [constancia, setConstancia] = useState(false);
  const [deportes, setDeportes] = useState(false);

  const enviarRegistro = () => {
    // 1. No se permiten campos vacíos
    if (!nombre.trim() || !carrera.trim() || !semestre.trim()) {
      mostrarAlerta('Campos incompletos', 'Debes llenar todos los campos.');
      return;
    }

    // 2. El semestre debe ser numérico
    if (!/^\d+$/.test(semestre.trim())) {
      mostrarAlerta('Error', 'El semestre debe ser un número.');
      return;
    }

    // 3. Mostrar resumen
    const si = (valor) => (valor ? 'Sí' : 'No');
    mostrarAlerta(
      'Registro enviado',
      `Nombre: ${nombre.trim()}\n` +
        `Carrera: ${carrera.trim()}\n` +
        `Semestre: ${semestre.trim()}\n\n` +
        `Taller: ${si(taller)}\n` +
        `Constancia: ${si(constancia)}\n` +
        `Deportes: ${si(deportes)}`
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Registro de Evento Universitario</Text>

        <TextInput
          style={styles.input}
          placeholder="Nombre completo"
          value={nombre}
          onChangeText={setNombre}
        />
        <TextInput
          style={styles.input}
          placeholder="Carrera"
          value={carrera}
          onChangeText={setCarrera}
        />
        <TextInput
          style={styles.input}
          placeholder="Semestre"
          value={semestre}
          onChangeText={setSemestre}
          keyboardType="numeric"
        />

        <Text style={styles.subtitulo}>Opciones</Text>

        <View style={styles.fila}>
          <Text style={styles.pregunta}>¿Asistirá al taller?</Text>
          <Switch value={taller} onValueChange={setTaller} />
        </View>
        <View style={styles.fila}>
          <Text style={styles.pregunta}>¿Requiere constancia?</Text>
          <Switch value={constancia} onValueChange={setConstancia} />
        </View>
        <View style={styles.fila}>
          <Text style={styles.pregunta}>¿Participará en deportes?</Text>
          <Switch value={deportes} onValueChange={setDeportes} />
        </View>

        <View style={styles.boton}>
          <Button title="Enviar Registro" onPress={enviarRegistro} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20, paddingTop: 40 },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  subtitulo: { fontSize: 18, fontWeight: 'bold', marginTop: 10, marginBottom: 10 },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  pregunta: { fontSize: 16 },
  boton: { marginTop: 20 },
});