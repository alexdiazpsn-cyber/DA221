import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { agregarUsuario } from "../services/usuariosService";

export default function AltaUsuariosScreen() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");

  async function guardar() {
    try {
      await agregarUsuario({ nombre, edad });
      setNombre("");
      setEdad("");
      router.replace("/consulta");
    } catch (error) {
      alert(error.message || "No se pudo guardar el usuario.");
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Registrar usuario</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          accessibilityLabel="Nombre"
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Escribe el nombre"
        />
        <Text style={styles.label}>Edad</Text>
        <TextInput
          accessibilityLabel="Edad"
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Escribe la edad"
          keyboardType="numeric"
        />
        <Pressable style={styles.button} onPress={guardar}>
          <Text style={styles.buttonText}>Guardar usuario</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FA", padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: 20,
  },
  card: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 20 },
  label: { color: "#374151", fontWeight: "bold", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    marginBottom: 18,
  },
  button: {
    backgroundColor: "#2563EB",
    borderRadius: 8,
    padding: 13,
    alignItems: "center",
  },
  buttonText: { color: "#FFFFFF", fontWeight: "bold" },
});
