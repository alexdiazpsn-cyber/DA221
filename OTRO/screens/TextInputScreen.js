import React, { useState } from 'react';
import { StyleSheet, View, TextInput, Text, Button, Alert, ScrollView } from 'react-native';

export default function TextInputScreen() {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  const alertaSimple = () => {
    Alert.alert('Hola', 'Esta es una alerta');
  };

  const alertaDosBotones = () => {
    Alert.alert(
      'Confirmación',
      '¿Estás seguro de continuar?',
      [{ text: 'Cancelar' }, { text: 'Aceptar' }]
    );
  };

  const mostrarNombre =() =>{
    Alert.alert('Tu nombre', nombre == '' ? 'No escribisten nada' : nombre)
  };

  return(
    <ScrollView contentContainerStyle = {styles.container}>
      <Text style={styles.tiulo}> TextInput y Alert</Text>

      <text style={styles.subtitulo}>1. TextInput básico</text>

      <TextInput
      style={styles.input}
      placeholder='Escribe tu nombre'
      value={nombre}
      onChange={setNombre}
      />
      <text>Escribiste: {nombre}</text>

      <Text style={styles.subtitulo}>2. Teclado numerico</Text>
      <TextInput
      style={styles.input}
      placeholder='Edad'
      keyboardType='Numeric'
      maxLength={3}
      value={edad}
      onChange={setEdad}
        />

        <text style={styles.subtitulo}>3. Contraseña (secureTextureEntry</text>
        <TextInput
        style={styles.input}
        placeholder='Contraseña'
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
        />

        <text style={styles.subtitulo}>4. Varias lineas</text>
        <TextInput 
        style={[styles.input, styles.grande]}
        placeholder='Escribe un comentario'
        multiline={true}
        numberOfLines={4}
        value={comentario}
        onChangeText={setComentario}
          />
        
        <text style={styles.subtitulo}>Ejemplos alert</text>
        <view>
          <Button tittle="Alerta simple" onPress={alertaSimple} />
        </view>
        <view style={styles.boton}>
          <Button title='Alerta con dos botones' onPress={alertaDosBotones}/>
          </view>
          <view>
          <Button tittle="Mostrar mi nombre" onPress={mostrarNombre}/>
        </view>
    </ScrollView>
  )

  const styles = StyleSheet.create({
    container: {padding: 24, paddingTop: 60, backgroundColor:'#fff'}
    tiulo:{fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom:10}},
    subtitulo: {fontSize: 16, fontWeight:'bold', marginTop: 16, marginBottom:6},
    borderWidth: 1;,
    borderColor:'#999',
    borderRadius:6,
    padding: 10,
    fontSize: 16,
  })