import React, { useEffect, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  actualizarUsuario,
  buscarUsuario,
} from "../services/usuariosService";

export default function ActualizarUsuarioScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    async function cargarUsuario() {
      try {
        const idNumero = typeof id === "string" ? Number(id) : NaN;
        const usuario =
          Number.isInteger(idNumero) && idNumero > 0
            ? await buscarUsuario(idNumero)
            : null;

        if (!usuario) {
          alert("No se encontró el usuario solicitado.");
          return;
        }

        setNombre(usuario.nombre);
        setEdad(String(usuario.edad));
        setCargado(true);
      } catch (error) {
        alert(error.message || "No se pudo cargar el usuario.");
      }
    }

    cargarUsuario();
  }, [id]);

  async function guardarCambios() {
    try {
      const idNumero = typeof id === "string" ? Number(id) : NaN;
      if (!Number.isInteger(idNumero) || idNumero <= 0) {
        throw new Error("No se indicó qué usuario actualizar.");
      }

      await actualizarUsuario(idNumero, { nombre, edad });
      router.replace({ pathname: "/detalle", params: { id: String(idNumero) } });
    } catch (error) {
      alert(error.message || "No se pudieron guardar los cambios.");
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Actualizar usuario</Text>
      <View style={styles.card}>
        {cargado ? (
          <>
            <Text style={styles.label}>Nombre</Text>
            <TextInput
              accessibilityLabel="Nombre"
              style={styles.input}
              value={nombre}
              onChangeText={setNombre}
              placeholder="Nombre"
            />
            <Text style={styles.label}>Edad</Text>
            <TextInput
              accessibilityLabel="Edad"
              style={styles.input}
              value={edad}
              onChangeText={setEdad}
              placeholder="Edad"
              keyboardType="numeric"
            />
            <Pressable style={styles.button} onPress={guardarCambios}>
              <Text style={styles.buttonText}>Guardar cambios</Text>
            </Pressable>
          </>
        ) : null}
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
    backgroundColor: "#D97706",
    borderRadius: 8,
    padding: 13,
    alignItems: "center",
  },
  buttonText: { color: "#FFFFFF", fontWeight: "bold" },
});
