import React, { useCallback, useState } from "react";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { obtenerUsuarios } from "../services/usuariosService";

export default function ConsultaUsuariosScreen() {
  const router = useRouter();
  const [usuarios, setUsuarios] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function cargarUsuarios() {
        try {
          setUsuarios(await obtenerUsuarios());
        } catch (error) {
          alert(error.message || "No se pudieron cargar los usuarios.");
        }
      }

      cargarUsuarios();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Usuarios registrados</Text>
      {usuarios.length === 0 ? (
        <Text style={styles.empty}>Aún no hay usuarios registrados.</Text>
      ) : null}
      <FlatList
        data={usuarios}
        keyExtractor={(usuario) => String(usuario.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/detalle",
                params: { id: String(item.id) },
              })
            }
          >
            <Text style={styles.name}>{item.nombre}</Text>
            <Text style={styles.age}>Edad: {item.edad} años</Text>
          </Pressable>
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <Pressable
              style={styles.button}
              onPress={() => router.push("/alta")}
            >
              <Text style={styles.buttonText}>Agregar usuario</Text>
            </Pressable>
          </View>
        }
      />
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
  list: { paddingBottom: 20 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  name: { color: "#1D4ED8", fontSize: 20, fontWeight: "bold" },
  age: { color: "#4B5563", marginTop: 8 },
  empty: { color: "#4B5563", textAlign: "center", marginVertical: 20 },
  footer: { alignItems: "center", marginTop: 8 },
  button: {
    backgroundColor: "#2563EB",
    borderRadius: 8,
    padding: 13,
    alignItems: "center",
    minWidth: 180,
  },
  buttonText: { color: "#FFFFFF", fontWeight: "bold" },
});
