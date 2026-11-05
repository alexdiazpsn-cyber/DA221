import React, { useState } from 'react';
import { StyleSheet, View, TextInput, Text, Button, Alert, ScrollView } from 'react-native';

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, backgroundColor: '#fff' },
  titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', marginTop: 16, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
  },
  grande: { minHeight: 100, textAlignVertical: 'top' },
  boton: { marginVertical: 8 },
});

export default function TextInputScreen() {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [password, setPassword] = useState('');
  const [comentario, setComentario] = useState('');

  const alertaSimple = () => {
    Alert.alert('Hola', 'Esta es una alerta');
  };

  const alertaDosBotones = () => {
    Alert.alert('Confirmación', '¿Estás seguro de continuar?', [
      { text: 'Cancelar' },
      { text: 'Aceptar' },
    ]);
  };

  const mostrarNombre = () => {
    Alert.alert('Tu nombre', nombre === '' ? 'No escribiste nada' : nombre);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>TextInput y Alert</Text>

      <Text style={styles.subtitulo}>1. TextInput básico</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe tu nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <Text>Escribiste: {nombre}</Text>

      <Text style={styles.subtitulo}>2. Teclado numérico</Text>
      <TextInput
        style={styles.input}
        placeholder="Edad"
        keyboardType="numeric"
        maxLength={3}
        value={edad}
        onChangeText={setEdad}
      />

      <Text style={styles.subtitulo}>3. Contraseña (secureTextEntry)</Text>
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.subtitulo}>4. Varias líneas</Text>
      <TextInput
        style={[styles.input, styles.grande]}
        placeholder="Escribe un comentario"
        multiline
        numberOfLines={4}
        value={comentario}
        onChangeText={setComentario}
      />

      <Text style={styles.subtitulo}>Ejemplos de alertas</Text>
      <View>
        <Button title="Alerta simple" onPress={alertaSimple} />
      </View>
      <View style={styles.boton}>
        <Button title="Alerta con dos botones" onPress={alertaDosBotones} />
      </View>
      <View>
        <Button title="Mostrar mi nombre" onPress={mostrarNombre} />
      </View>
    </ScrollView>
  );
}